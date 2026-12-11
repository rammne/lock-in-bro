import { afterAll, beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../app.js";
import { cleanupUsers, makeUser, type TestUser } from "./testUsers.js";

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

describe("taking the quiz", () => {
  let topicId: string;
  type Q = { id: string; position: number; choices: { id: string; position: number }[] };
  let quiz: { questions: Q[] };

  beforeAll(async () => {
    const list = await request(app).get(`/courses/${courseId}/topics`).set(auth(student)).expect(200);
    topicId = list.body.find((t: { week: number }) => t.week === 1).id;
    expect(list.body[0].attempt_status).toBeNull();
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

  it("answers 7 right + 3 wrong, can't lock in twice, and scores 7 / 10", async () => {
    for (const q of quiz.questions) {
      const correctPos = ((q.position - 1) % 4) + 1;
      const pick = q.position <= 7 ? correctPos : (correctPos % 4) + 1; // last 3 deliberately wrong
      const choice = q.choices.find((c) => c.position === pick)!;
      const res = await request(app).post(`/topics/${topicId}/answers`).set(auth(student)).send({ question_id: q.id, choice_id: choice.id }).expect(201);
      expect(res.body).toEqual({ locked: true }); // no right/wrong leak
    }
    const q1 = quiz.questions[0];
    await request(app).post(`/topics/${topicId}/answers`).set(auth(student)).send({ question_id: q1.id, choice_id: q1.choices[0].id }).expect(409);

    await request(app).get(`/topics/${topicId}/score`).set(auth(student)).expect(409); // not submitted yet
    const submit = await request(app).post(`/topics/${topicId}/submit`).set(auth(student)).expect(200);
    expect(submit.body).toEqual({ correct: 7, graded: 10 });
    const score = await request(app).get(`/topics/${topicId}/score`).set(auth(student)).expect(200);
    expect(score.body).toEqual({ correct: 7, graded: 10 });
  });

  it("after submit: quiz is closed for the student and the list shows 'submitted'", async () => {
    await request(app).get(`/topics/${topicId}/quiz`).set(auth(student)).expect(409);
    const list = await request(app).get(`/courses/${courseId}/topics`).set(auth(student)).expect(200);
    expect(list.body[0].attempt_status).toBe("submitted");
  });
});
