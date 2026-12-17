import { afterAll, beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../app.js";
import { cleanupUsers, makeUser, type TestUser } from "./testUsers.js";
import { supabaseAdmin } from "../supabase.js";

let instructor: TestUser;
let student: TestUser;
let outsider: TestUser; // student NOT enrolled in the course
let courseId: string;
const auth = (u: TestUser) => ({ Authorization: `Bearer ${u.token}` });

// 10 questions; correct choice = index (i % 4), so we know the answers in the test.
const questions = Array.from({ length: 10 }, (_, i) => ({
  body: `Question ${i + 1}?`,
  difficulty: (["easy", "medium", "hard"] as const)[i % 3],
  choices: ["A", "B", "C", "D"].map((l) => `${l}${i}`),
  correct_index: i % 4,
}));

beforeAll(async () => {
  [instructor, student, outsider] = await Promise.all([makeUser("instructor"), makeUser("student"), makeUser("student")]);
  const course = await request(app)
    .post("/courses")
    .set(auth(instructor))
    .send({ name: "Quiz course", code: `Q${Date.now().toString(36).toUpperCase()}` })
    .expect(201);
  courseId = course.body.id;
  await request(app).post("/courses/join").set(auth(student)).send({ join_code: course.body.join_code }).expect(201);
});
afterAll(cleanupUsers);

describe("POST /courses/:id/topics", () => {
  it("403 for a student token", async () => {
    await request(app).post(`/courses/${courseId}/topics`).set(auth(student)).send({ week: 1, title: "x", questions }).expect(403);
  });

  it("400 with an explanation when a question has no correct choice", async () => {
    const bad = [{ ...questions[0], correct_index: 7 }];
    const res = await request(app).post(`/courses/${courseId}/topics`).set(auth(instructor)).send({ week: 9, title: "Bad", questions: bad }).expect(400);
    expect(res.body.errors).toContain("question 1: pick exactly one correct choice");
  });

  it("instructor creates week 1 with 10 questions; same week again -> 409", async () => {
    const res = await request(app).post(`/courses/${courseId}/topics`).set(auth(instructor)).send({ week: 1, title: "Arrays", questions }).expect(201);
    expect(res.body.question_count).toBe(10);
    await request(app).post(`/courses/${courseId}/topics`).set(auth(instructor)).send({ week: 1, title: "Again", questions }).expect(409);
  });
});

describe("open -> take -> close -> review (issue 04)", () => {
  let topicId: string;
  type Q = { id: string; position: number; choices: { id: string; position: number }[] };
  let quiz: { questions: Q[] };
  const listWeek1 = async (u: TestUser) =>
    (await request(app).get(`/courses/${courseId}/topics`).set(auth(u)).expect(200)).body.find((t: { week: number }) => t.week === 1);

  beforeAll(async () => {
    const week1 = await listWeek1(student);
    topicId = week1.id;
    expect(week1).toMatchObject({ status: "draft", attempt_status: null, week_status: "upcoming" });
  });

  it("draft: student can't start; review refused", async () => {
    const res = await request(app).get(`/topics/${topicId}/quiz`).set(auth(student)).expect(409);
    expect(res.body.topic_status).toBe("draft");
    await request(app).get(`/topics/${topicId}/review`).set(auth(student)).expect(409);
  });

  it("only the owning instructor can open (student 403)", async () => {
    await request(app).post(`/topics/${topicId}/open`).set(auth(student)).expect(403);
  });

  it("can't close a draft", async () => {
    await request(app).post(`/topics/${topicId}/close`).set(auth(instructor)).expect(409);
  });

  it("question edit allowed while draft", async () => {
    const { data: q } = await supabaseAdmin.from("questions").select("id").eq("topic_id", topicId).eq("position", 1).single();
    const res = await request(app).patch(`/questions/${q!.id}`).set(auth(instructor)).send({ body: "Question 1 (fixed)?" }).expect(200);
    expect(res.body.body).toBe("Question 1 (fixed)?");
  });

  it("double-click on open: both succeed, only ONE changes anything", async () => {
    const [a, b] = await Promise.all([
      request(app).post(`/topics/${topicId}/open`).set(auth(instructor)),
      request(app).post(`/topics/${topicId}/open`).set(auth(instructor)),
    ]);
    expect([a.status, b.status]).toEqual([200, 200]);
    expect([a.body.changed, b.body.changed].sort()).toEqual([false, true]);
    expect(a.body.opened_at).toBe(b.body.opened_at); // the 2nd click didn't move the timestamp
    expect((await listWeek1(student)).week_status).toBe("open");
  });

  it("after open: editing a question is rejected (API 409 AND directly at the DB)", async () => {
    const { data: q } = await supabaseAdmin.from("questions").select("id, choices(id)").eq("topic_id", topicId).eq("position", 1).single();
    await request(app).patch(`/questions/${q!.id}`).set(auth(instructor)).send({ body: "sneaky edit" }).expect(409);
    // Even the secret-key client (bypasses RLS) can't: the trigger is the real lock.
    const { error } = await supabaseAdmin.from("choices").update({ body: "sneaky" }).eq("id", q!.choices[0].id);
    expect(error?.code).toBe("LK001");
  });

  it("outsider (not enrolled) gets 403", async () => {
    await request(app).get(`/topics/${topicId}/quiz`).set(auth(outsider)).expect(403);
  });

  it("quiz response contains no is_correct anywhere (D-036)", async () => {
    const res = await request(app).get(`/topics/${topicId}/quiz`).set(auth(student)).expect(200);
    quiz = res.body;
    expect(quiz.questions).toHaveLength(10);
    expect(quiz.questions[0].choices).toHaveLength(4);
    expect(JSON.stringify(res.body)).not.toContain("is_correct");
  });

  it("rejects a choice from a different question", async () => {
    const [q1, q2] = quiz.questions;
    await request(app).post(`/topics/${topicId}/answers`).set(auth(student)).send({ question_id: q1.id, choice_id: q2.choices[0].id }).expect(400);
  });

  it("answers 7 right + 3 wrong, can't lock in twice, submit reveals nothing", async () => {
    for (const q of quiz.questions) {
      const correctPos = ((q.position - 1) % 4) + 1;
      const pick = q.position <= 7 ? correctPos : (correctPos % 4) + 1; // last 3 deliberately wrong
      const choice = q.choices.find((c) => c.position === pick)!;
      const res = await request(app).post(`/topics/${topicId}/answers`).set(auth(student)).send({ question_id: q.id, choice_id: choice.id }).expect(201);
      expect(res.body).toEqual({ locked: true }); // no right/wrong leak
    }
    const q1 = quiz.questions[0];
    await request(app).post(`/topics/${topicId}/answers`).set(auth(student)).send({ question_id: q1.id, choice_id: q1.choices[0].id }).expect(409);

    const submit = await request(app).post(`/topics/${topicId}/submit`).set(auth(student)).expect(200);
    expect(submit.body).toEqual({ submitted: true }); // no score until close (D-038)
    await request(app).get(`/topics/${topicId}/quiz`).set(auth(student)).expect(409);
    expect((await listWeek1(student)).week_status).toBe("done");
  });

  it("review endpoint refuses while the quiz is open", async () => {
    const res = await request(app).get(`/topics/${topicId}/review`).set(auth(student)).expect(409);
    expect(JSON.stringify(res.body)).not.toContain("is_correct");
  });

  it("double-click on close: one change; re-open is refused", async () => {
    const [a, b] = await Promise.all([
      request(app).post(`/topics/${topicId}/close`).set(auth(instructor)),
      request(app).post(`/topics/${topicId}/close`).set(auth(instructor)),
    ]);
    expect([a.status, b.status]).toEqual([200, 200]);
    expect([a.body.changed, b.body.changed].sort()).toEqual([false, true]);
    await request(app).post(`/topics/${topicId}/open`).set(auth(instructor)).expect(409);
  });

  it("after close: student sees right/wrong + 7 / 10; late answers are refused", async () => {
    const res = await request(app).get(`/topics/${topicId}/review`).set(auth(student)).expect(200);
    expect(res.body.score).toEqual({ correct: 7, graded: 10 });
    expect(res.body.questions).toHaveLength(10);
    const q10 = res.body.questions[9];
    expect(q10.answer_status).toBe("wrong");
    expect(q10.choices.filter((c: { is_correct: boolean }) => c.is_correct)).toHaveLength(1);
    expect(q10.picked_choice_id).not.toBe(q10.choices.find((c: { is_correct: boolean }) => c.is_correct).id);

    const q1 = quiz.questions[0];
    await request(app).post(`/topics/${topicId}/answers`).set(auth(student)).send({ question_id: q1.id, choice_id: q1.choices[1].id }).expect(409);
  });

  it("a student who never started sees 'closed' and a 0 score review", async () => {
    const late = await makeUser("student");
    const { data: c } = await supabaseAdmin.from("courses").select("join_code").eq("id", courseId).single();
    await request(app).post("/courses/join").set(auth(late)).send({ join_code: c!.join_code }).expect(201);
    expect((await listWeek1(late)).week_status).toBe("closed");
    await request(app).get(`/topics/${topicId}/quiz`).set(auth(late)).expect(409);
    const review = await request(app).get(`/topics/${topicId}/review`).set(auth(late)).expect(200);
    expect(review.body).toMatchObject({ attempt_status: null, score: { correct: 0, graded: 10 } });
  });
});
