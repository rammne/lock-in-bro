import { Router, type Response } from "express";
import { supabaseAdmin } from "../supabase.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { courseAccess, topicAccess } from "../lib/access.js";
import { isUuid, parseTopicInput } from "../lib/topicInput.js";
import { scoreAttempt, type AnswerStatus } from "../lib/scoring.js";

const UNIQUE_VIOLATION = "23505";

export const topicsRouter = Router();

const deny = (res: Response, status: 403 | 404) =>
  res.status(status).json({ error: status === 404 ? "Not found" : "You don't have access to this course" });

// ───────────────────────── Instructor ─────────────────────────

// POST /courses/:courseId/topics {week, title, questions:[{body, difficulty, choices[4], correct_index}]}
topicsRouter.post("/courses/:courseId/topics", requireAuth, requireRole("instructor"), async (req, res) => {
  const { courseId } = req.params;
  if (!isUuid(courseId)) return deny(res, 404);
  const denied = await courseAccess(courseId, req.user!);
  if (denied) return deny(res, denied);

  const parsed = parseTopicInput(req.body);
  if (!parsed.ok) return res.status(400).json({ error: parsed.errors.join("; "), errors: parsed.errors });
  const { week, title, questions } = parsed.value;

  // 1) topic. UNIQUE (course_id, week) -> 409 instead of a check-then-insert race.
  const { data: topic, error: topicError } = await supabaseAdmin
    .from("topics")
    .insert({ course_id: courseId, week, title })
    .select("id, week, title")
    .single();
  if (topicError?.code === UNIQUE_VIOLATION) return res.status(409).json({ error: `Week ${week} already has a topic` });
  if (topicError) throw topicError;

  // 2) + 3) questions, then choices: one batch insert each (3 round-trips total, not 1 + 10 + 40).
  // supabase-js has no multi-statement transaction, so on failure we undo by deleting the topic
  // (ON DELETE CASCADE removes any questions/choices already written).
  try {
    const { data: qRows, error: qError } = await supabaseAdmin
      .from("questions")
      .insert(questions.map((q, i) => ({ topic_id: topic.id, position: i + 1, body: q.body, difficulty: q.difficulty })))
      .select("id, position");
    if (qError) throw qError;

    const idByPosition = new Map(qRows.map((r) => [r.position as number, r.id as string]));
    const choiceRows = questions.flatMap((q, i) =>
      q.choices.map((body, c) => ({
        question_id: idByPosition.get(i + 1)!,
        position: c + 1,
        body,
        is_correct: c === q.correct_index,
      })),
    );
    const { error: cError } = await supabaseAdmin.from("choices").insert(choiceRows);
    if (cError) throw cError;
  } catch (err) {
    await supabaseAdmin.from("topics").delete().eq("id", topic.id);
    throw err;
  }

  res.status(201).json({ ...topic, question_count: questions.length });
});

// GET /courses/:courseId/topics — owner instructor or enrolled student.
// Students also get their attempt status per topic (null = not started).
topicsRouter.get("/courses/:courseId/topics", requireAuth, async (req, res) => {
  const { courseId } = req.params;
  if (!isUuid(courseId)) return deny(res, 404);
  const denied = await courseAccess(courseId, req.user!);
  if (denied) return deny(res, denied);

  const { data: topics, error } = await supabaseAdmin
    .from("topics")
    .select("id, week, title, questions(count)")
    .eq("course_id", courseId)
    .order("week");
  if (error) throw error;

  let statusByTopic = new Map<string, string>();
  if (req.user!.role === "student" && topics.length) {
    const { data: attempts, error: aError } = await supabaseAdmin
      .from("attempts")
      .select("topic_id, status")
      .eq("student_id", req.user!.id)
      .in("topic_id", topics.map((t) => t.id));
    if (aError) throw aError;
    statusByTopic = new Map(attempts.map((a) => [a.topic_id, a.status]));
  }

  res.json(
    topics.map((t) => ({
      id: t.id,
      week: t.week,
      title: t.title,
      question_count: (t.questions as unknown as { count: number }[])[0]?.count ?? 0,
      ...(req.user!.role === "student" ? { attempt_status: statusByTopic.get(t.id) ?? null } : {}),
    })),
  );
});

// ───────────────────────── Student ─────────────────────────

interface Attempt {
  id: string;
  status: "in_progress" | "kicked_out" | "submitted";
}

// Ownership (D-065 #2): the attempt is ALWAYS found from (logged-in user, topic),
// never from an attempt id the client sends — so a student can't touch someone else's.
async function findAttempt(topicId: string, studentId: string): Promise<Attempt | null> {
  const { data, error } = await supabaseAdmin
    .from("attempts")
    .select("id, status")
    .eq("topic_id", topicId)
    .eq("student_id", studentId)
    .maybeSingle();
  if (error) throw error;
  return data as Attempt | null;
}

async function getOrCreateAttempt(topicId: string, studentId: string): Promise<Attempt> {
  const existing = await findAttempt(topicId, studentId);
  if (existing) return existing;
  const { data, error } = await supabaseAdmin
    .from("attempts")
    .insert({ topic_id: topicId, student_id: studentId })
    .select("id, status")
    .single();
  // Two tabs opened at once: the 2nd insert loses on UNIQUE (topic_id, student_id) -> read the winner.
  if (error?.code === UNIQUE_VIOLATION) return (await findAttempt(topicId, studentId))!;
  if (error) throw error;
  return data as Attempt;
}

// Score is computed from answer rows every time (D-005/D-014), never stored.
async function computeScore(topicId: string, attemptId: string) {
  const [{ count, error: qError }, { data: answers, error: aError }] = await Promise.all([
    supabaseAdmin.from("questions").select("id", { count: "exact", head: true }).eq("topic_id", topicId),
    supabaseAdmin.from("answers").select("status").eq("attempt_id", attemptId),
  ]);
  if (qError) throw qError;
  if (aError) throw aError;
  return scoreAttempt(count ?? 0, answers.map((a) => a.status as AnswerStatus));
}

// GET /topics/:topicId/quiz — starts (or resumes) the attempt and returns questions WITHOUT is_correct.
topicsRouter.get("/topics/:topicId/quiz", requireAuth, requireRole("student"), async (req, res) => {
  const { topicId } = req.params;
  if (!isUuid(topicId)) return deny(res, 404);
  const access = await topicAccess(topicId, req.user!);
  if ("status" in access) return deny(res, access.status);

  const attempt = await getOrCreateAttempt(topicId, req.user!.id);
  if (attempt.status !== "in_progress") {
    return res.status(409).json({ error: `This quiz is ${attempt.status.replace("_", " ")}`, status: attempt.status });
  }

  // Explicit column list = the allow-list. is_correct is simply never selected (D-036).
  const [{ data: questions, error: qError }, { data: answered, error: aError }] = await Promise.all([
    supabaseAdmin
      .from("questions")
      .select("id, position, body, difficulty, choices ( id, position, body )")
      .eq("topic_id", topicId)
      .order("position")
      .order("position", { referencedTable: "choices" }),
    supabaseAdmin.from("answers").select("question_id").eq("attempt_id", attempt.id),
  ]);
  if (qError) throw qError;
  if (aError) throw aError;

  const { id, week, title } = access.topic;
  res.json({
    topic: { id, week, title },
    status: attempt.status,
    questions,
    answered_question_ids: answered.map((a) => a.question_id),
  });
});

// POST /topics/:topicId/answers {question_id, choice_id} — lock in one answer. Correctness decided HERE.
topicsRouter.post("/topics/:topicId/answers", requireAuth, requireRole("student"), async (req, res) => {
  const { topicId } = req.params;
  const { question_id, choice_id } = req.body ?? {};
  if (!isUuid(topicId)) return deny(res, 404);
  if (!isUuid(question_id) || !isUuid(choice_id)) {
    return res.status(400).json({ error: "question_id and choice_id must be valid ids" });
  }
  const access = await topicAccess(topicId, req.user!);
  if ("status" in access) return deny(res, access.status);

  const attempt = await findAttempt(topicId, req.user!.id);
  if (!attempt) return res.status(409).json({ error: "Open the quiz first" });
  if (attempt.status !== "in_progress") return res.status(409).json({ error: `This quiz is ${attempt.status.replace("_", " ")}` });

  // One query checks the whole chain: choice -> belongs to question -> belongs to THIS topic (D-065 #3).
  const { data: choice, error: cError } = await supabaseAdmin
    .from("choices")
    .select("id, is_correct, questions!inner ( topic_id )")
    .eq("id", choice_id)
    .eq("question_id", question_id)
    .eq("questions.topic_id", topicId)
    .maybeSingle();
  if (cError) throw cError;
  if (!choice) return res.status(400).json({ error: "That choice is not part of this question" });

  // PK (attempt_id, question_id): a 2nd lock-in on the same question fails at the DB.
  const { error: insertError } = await supabaseAdmin.from("answers").insert({
    attempt_id: attempt.id,
    question_id,
    choice_id,
    status: choice.is_correct ? "correct" : "wrong",
  });
  if (insertError?.code === UNIQUE_VIOLATION) return res.status(409).json({ error: "Already locked in" });
  if (insertError) throw insertError;

  // Deliberately NOT telling the student right/wrong yet (review comes in issue 04).
  res.status(201).json({ locked: true });
});

// POST /topics/:topicId/submit — finish the attempt; returns the computed score. Idempotent.
topicsRouter.post("/topics/:topicId/submit", requireAuth, requireRole("student"), async (req, res) => {
  const { topicId } = req.params;
  if (!isUuid(topicId)) return deny(res, 404);
  const access = await topicAccess(topicId, req.user!);
  if ("status" in access) return deny(res, access.status);

  const attempt = await findAttempt(topicId, req.user!.id);
  if (!attempt) return res.status(409).json({ error: "Open the quiz first" });
  if (attempt.status === "in_progress") {
    const { error } = await supabaseAdmin
      .from("attempts")
      .update({ status: "submitted", submitted_at: new Date().toISOString() })
      .eq("id", attempt.id)
      .eq("status", "in_progress"); // only flips once, even if two submits race
    if (error) throw error;
  }
  res.json(await computeScore(topicId, attempt.id));
});

// GET /topics/:topicId/score — only after submit.
topicsRouter.get("/topics/:topicId/score", requireAuth, requireRole("student"), async (req, res) => {
  const { topicId } = req.params;
  if (!isUuid(topicId)) return deny(res, 404);
  const access = await topicAccess(topicId, req.user!);
  if ("status" in access) return deny(res, access.status);

  const attempt = await findAttempt(topicId, req.user!.id);
  if (attempt?.status !== "submitted") return res.status(409).json({ error: "Submit the quiz first" });
  res.json(await computeScore(topicId, attempt.id));
});
