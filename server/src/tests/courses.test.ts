import { afterAll, beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../app.js";
import { supabaseAdmin } from "../supabase.js";
import { cleanupUsers, makeUser, type TestUser } from "./testUsers.js";

let instructor: TestUser;
let student: TestUser;
const auth = (u: TestUser) => ({ Authorization: `Bearer ${u.token}` });
const uniqueCode = () => `T${Date.now().toString(36).toUpperCase()}`;

beforeAll(async () => {
  [instructor, student] = await Promise.all([makeUser("instructor"), makeUser("student")]);
});
afterAll(cleanupUsers);

describe("auth", () => {
  it("401 without a token", async () => {
    await request(app).get("/me").expect(401);
  });

  it("401 with a garbage token", async () => {
    await request(app).get("/me").set({ Authorization: "Bearer not-a-jwt" }).expect(401);
  });

  it("/me returns the role from public.users", async () => {
    const res = await request(app).get("/me").set(auth(instructor)).expect(200);
    expect(res.body.u_role).toBe("instructor");
  });
});

describe("POST /courses", () => {
  it("403 for a student token", async () => {
    await request(app).post("/courses").set(auth(student)).send({ name: "Hack", code: uniqueCode() }).expect(403);
  });

  it("instructor creates a course with a ≤10-char join code", async () => {
    const res = await request(app).post("/courses").set(auth(instructor)).send({ name: "Algo", code: uniqueCode() }).expect(201);
    expect(res.body.join_code).toMatch(/^[A-Z0-9]{1,10}$/);
  });

  it("409 on a duplicate course code", async () => {
    const code = uniqueCode();
    await request(app).post("/courses").set(auth(instructor)).send({ name: "A", code }).expect(201);
    await request(app).post("/courses").set(auth(instructor)).send({ name: "B", code }).expect(409);
  });
});

describe("POST /courses/join", () => {
  let course: { id: string; join_code: string };

  beforeAll(async () => {
    const res = await request(app).post("/courses").set(auth(instructor)).send({ name: "Join me", code: uniqueCode() });
    course = res.body;
  });

  it("404 with a wrong code", async () => {
    await request(app).post("/courses/join").set(auth(student)).send({ join_code: "ZZZZZZZZZZ" }).expect(404);
  });

  it("joins with a lowercase/padded code and the course shows in GET /courses", async () => {
    const res = await request(app)
      .post("/courses/join")
      .set(auth(student))
      .send({ join_code: `  ${course.join_code.toLowerCase()} ` })
      .expect(201);
    expect(res.body.alreadyEnrolled).toBe(false);

    const list = await request(app).get("/courses").set(auth(student)).expect(200);
    expect(list.body.map((c: { id: string }) => c.id)).toContain(course.id);
    expect(list.body[0]).not.toHaveProperty("join_code");
  });

  it("joining twice does not create a duplicate enrollment", async () => {
    const res = await request(app).post("/courses/join").set(auth(student)).send({ join_code: course.join_code }).expect(200);
    expect(res.body.alreadyEnrolled).toBe(true);

    const { count } = await supabaseAdmin
      .from("enrollments")
      .select("*", { count: "exact", head: true })
      .eq("course_id", course.id)
      .eq("user_id", student.id);
    expect(count).toBe(1);
  });

  it("instructor sees their own course with its join code", async () => {
    const list = await request(app).get("/courses").set(auth(instructor)).expect(200);
    expect(list.body.find((c: { id: string }) => c.id === course.id)?.join_code).toBe(course.join_code);
  });
});
