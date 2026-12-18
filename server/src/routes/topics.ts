import { Router, type Response } from "express";
import { supabaseAdmin } from "../supabase.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { courseAccess, topicAccess, type TopicRow } from "../lib/access.js";
import { DIFFICULTIES, LIMITS, isUuid, parseTopicInput, type Difficulty } from "../lib/topicInput.js";
import { scoreAttempt, type AnswerStatus } from "../lib/scoring.js";
import { canReview, weekStatus, type AttemptStatus, type TopicStatus } from "../lib/weekStatus.js";

const UNIQUE_VIOLATION = "23505";
const QUESTIONS_LOCKED = "LK001"; // raised by trigger reject_edit_after_open (migration 003)
const QUIZ_NOT_OPEN = "LK002"; // raised by trigger reject_answer_unless_open (migration 003)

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
    .select("id, week, title, status, questions(count)")
    .eq("course_id", courseId)
    .order("week");
  if (error) throw error;

  let statusByTopic = new Map<string, AttemptStatus>();
  if (req.user!.role === "student" && topics.length) {
    const { data: attempts, error: aError } = await supabaseAdmin
      .from("attempts")
      .select("topic_id, status")
      .eq("student_id", req.user!.id)
      .in("topic_id", topics.map((t) => t.id));
    if (aError) throw aError;
    statusByTopic = new Map(attempts.map((a) => [a.topic_id as string, a.status as AttemptStatus]));
  }

  res.json(
    topics.map((t) => ({
      id: t.id,
      week: t.week,
      title: t.title,
      status: t.status as TopicStatus,
      question_count: (t.questions as unknown as { count: number }[])[0]?.count ?? 0,
      ...(req.user!.role === "student"
        ? {
            attempt_status: statusByTopic.get(t.id) ?? null,
            week_status: weekStatus(t.status as TopicStatus, statusByTopic.get(t.id) ?? null),
          }
        : {}),
    })),
  );
});

// POST /topics/:topicId/open and /close — the state machine draft -> open -> closed (D-037, D-083).
// ONE conditional UPDATE does check + write atomically: "set open WHERE status is still draft".
// Two clicks racing: Postgres runs them one after the other on the row; the 2nd sees status='open',
// matches 0 rows, and changes nothing. No read-then-write window in Express.
const TRANSITIONS = {
  open: { from: "draft", to: "open", stamp: "opened_at" },
  close: { from: "open", to: "closed", stamp: "closed_at" },
} as const;

for (const action of ["open", "close"] as const) {
  topicsRouter.post(`/topics/:topicId/${action}`, requireAuth, requireRole("instructor"), async (req, res) => {
    const { topicId } = req.params;
    if (!isUuid(topicId)) return deny(res, 404);
    const access = await topicAccess(topicId, req.user!);
    if ("status" in access) return deny(res, access.status);

    const { from, to, stamp } = TRANSITIONS[action];
    const { data: changed, error } = await supabaseAdmin
      .from("topics")
      .update({ status: to, [stamp]: new Date().toISOString() }) // server clock decides (D-028)
      .eq("id", topicId)
      .eq("status", from) // <- the guard that makes it atomic
      .select("id, status, opened_at, closed_at");
    if (error) throw error;
    if (changed.length === 1) return res.json({ ...changed[0], changed: true });

    // 0 rows: either a duplicate click (already in the target state -> harmless no-op)
    // or an illegal move (e.g. closing a draft, re-opening a closed quiz) -> 409.
    const { data: now, error: e2 } = await supabaseAdmin
      .from("topics")
      .select("id, status, opened_at, closed_at")
      .eq("id", topicId)
      .single();
    if (e2) throw e2;
    if (now.status === to) return res.json({ ...now, changed: false });
    return res.status(409).json({ error: `Can't ${action} a quiz that is ${now.status}`, status: now.status });
  });
}

// PATCH /questions/:questionId {body?, difficulty?} — fix a question while the quiz is still a draft.
// There is deliberately NO status check here: the DB trigger (D-039, D-083) is the single guard,
// and we only translate its error into a 409.
topicsRouter.patch("/questions/:questionId", requireAuth, requireRole("instructor"), async (req, res) => {
  const { questionId } = req.params;
  if (!isUuid(questionId)) return deny(res, 404);
  const { data: question, error } = await supabaseAdmin.from("questions").select("id, topic_id").eq("id", questionId).maybeSingle();
  if (error) throw error;
  if (!question) return deny(res, 404);
  const access = await topicAccess(question.topic_id, req.user!);
  if ("status" in access) return deny(res, access.status);

  const patch: { body?: string; difficulty?: Difficulty } = {};
  const { body, difficulty } = req.body ?? {};
  if (body !== undefined) {
    const text = typeof body === "string" ? body.trim() : "";
    if (!text || text.length > LIMITS.questionMax) return res.status(400).json({ error: `text is required (max ${LIMITS.questionMax} chars)` });
    patch.body = text;
  }
  if (difficulty !== undefined) {
    if (!DIFFICULTIES.includes(difficulty)) return res.status(400).json({ error: "difficulty must be easy, medium or hard" });
    patch.difficulty = difficulty;
  }
  if (!Object.keys(patch).length) return res.status(400).json({ error: "Nothing to change" });

  const { data: updated, error: uError } = await supabaseAdmin
    .from("questions")
    .update(patch)
    .eq("id", questionId)
    .select("id, position, body, difficulty")
    .single();
  if (uError?.code === QUESTIONS_LOCKED) return res.status(409).json({ error: "This quiz has been opened; its questions are locked" });
  if (uError) throw uError;
  res.json(updated);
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

// GET /topics/:topicId/quiz — starts (or resumes) the attempt and returns questions WITHOUT is_correct.
topicsRouter.get("/topics/:topicId/quiz", requireAuth, requireRole("student"), async (req, res) => {
  const { topicId } = req.params;
  if (!isUuid(topicId)) return deny(res, 404);
  const access = await topicAccess(topicId, req.user!);
  if ("status" in access) return deny(res, access.status);
  if (access.topic.status !== "open") return notOpen(res, access.topic);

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
  if (access.topic.status !== "open") return notOpen(res, access.topic);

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
  // Closed between our check above and this insert: the trigger caught it.
  if (insertError?.code === QUIZ_NOT_OPEN) return res.status(409).json({ error: "This quiz has been closed", topic_status: "closed" });
  if (insertError) throw insertError;

  // Deliberately NOT telling the student right/wrong yet: that waits for the close (D-038).
  res.status(201).json({ locked: true });
});

// POST /topics/:topicId/submit — finish the attempt. Idempotent. No score yet: it is revealed
// with the right/wrong answers after the instructor closes the quiz (D-038).
topicsRouter.post("/topics/:topicId/submit", requireAuth, requireRole("student"), async (req, res) => {
  const { topicId } = req.params;
  if (!isUuid(topicId)) return deny(res, 404);
  const access = await topicAccess(topicId, req.user!);
  if ("status" in access) return deny(res, access.status);

  const attempt = await findAttempt(topicId, req.user!.id);
  if (!attempt) return res.status(409).json({ error: "Open the quiz first" });
  if (attempt.status === "in_progress") {
    if (access.topic.status !== "open") return notOpen(res, access.topic);
    const { error } = await supabaseAdmin
      .from("attempts")
      .update({ status: "submitted", submitted_at: new Date().toISOString() })
      .eq("id", attempt.id)
      .eq("status", "in_progress"); // only flips once, even if two submits race
    if (error) throw error;
  }
  res.json({ submitted: true });
});

// GET /topics/:topicId/review — right/wrong per question + score, ONLY once the quiz is closed (D-038).
// This is the one student endpoint that selects is_correct, so the gate comes before any query.
topicsRouter.get("/topics/:topicId/review", requireAuth, requireRole("student"), async (req, res) => {
  const { topicId } = req.params;
  if (!isUuid(topicId)) return deny(res, 404);
  const access = await topicAccess(topicId, req.user!);
  if ("status" in access) return deny(res, access.status);
  if (!canReview(access.topic.status)) {
    return res.status(409).json({ error: "Answers are shown after the instructor closes the quiz", topic_status: access.topic.status });
  }

  const attempt = await findAttempt(topicId, req.user!.id);
  const [{ data: questions, error: qError }, { data: answers, error: aError }] = await Promise.all([
    supabaseAdmin
      .from("questions")
      .select("id, position, body, difficulty, choices ( id, position, body, is_correct )")
      .eq("topic_id", topicId)
      .order("position")
      .order("position", { referencedTable: "choices" }),
    attempt
      ? supabaseAdmin.from("answers").select("question_id, choice_id, status").eq("attempt_id", attempt.id)
      : Promise.resolve({ data: [] as { question_id: string; choice_id: string | null; status: string }[], error: null }),
  ]);
  if (qError) throw qError;
  if (aError) throw aError;

  const byQuestion = new Map(answers!.map((a) => [a.question_id, a]));
  const { id, week, title } = access.topic;
  res.json({
    topic: { id, week, title },
    attempt_status: attempt?.status ?? null,
    score: scoreAttempt(questions.length, answers!.map((a) => a.status as AnswerStatus)),
    questions: questions.map((q) => ({
      ...q,
      picked_choice_id: byQuestion.get(q.id)?.choice_id ?? null,
      answer_status: byQuestion.get(q.id)?.status ?? null, // null = not answered (counts as wrong)
    })),
  });
});

function notOpen(res: Response, topic: TopicRow) {
  const msg = topic.status === "draft" ? "This quiz hasn't been opened yet" : "This quiz has been closed";
  return res.status(409).json({ error: msg, topic_status: topic.status });
}
