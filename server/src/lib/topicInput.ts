// Pure validation of the "create topic" body (D-065 #3: validate on the server).
// Returns either a clean, trimmed value or a list of human-readable errors.

export const LIMITS = {
  weekMin: 1,
  weekMax: 52,
  titleMax: 200,
  questionsMin: 1,
  questionsMax: 20,
  questionMax: 2000,
  choiceMax: 500,
  choicesPerQuestion: 4,
} as const;

export const DIFFICULTIES = ["easy", "medium", "hard"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

export interface QuestionInput {
  body: string;
  difficulty: Difficulty;
  choices: string[]; // exactly 4
  correct_index: number; // 0..3
}
export interface TopicInput {
  week: number;
  title: string;
  questions: QuestionInput[];
}

type Result = { ok: true; value: TopicInput } | { ok: false; errors: string[] };

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function parseTopicInput(raw: unknown): Result {
  const errors: string[] = [];
  const body = (raw ?? {}) as Record<string, unknown>;

  const week = body.week;
  if (!Number.isInteger(week) || (week as number) < LIMITS.weekMin || (week as number) > LIMITS.weekMax) {
    errors.push(`week must be an integer ${LIMITS.weekMin}-${LIMITS.weekMax}`);
  }
  const title = str(body.title);
  if (!title || title.length > LIMITS.titleMax) errors.push(`title is required (max ${LIMITS.titleMax} chars)`);

  const rawQs = body.questions;
  if (!Array.isArray(rawQs) || rawQs.length < LIMITS.questionsMin || rawQs.length > LIMITS.questionsMax) {
    errors.push(`questions must be an array of ${LIMITS.questionsMin}-${LIMITS.questionsMax}`);
    return { ok: false, errors };
  }

  const questions: QuestionInput[] = rawQs.map((q, i) => {
    const n = `question ${i + 1}`;
    const qb = (q ?? {}) as Record<string, unknown>;
    const text = str(qb.body);
    if (!text || text.length > LIMITS.questionMax) errors.push(`${n}: text is required (max ${LIMITS.questionMax} chars)`);

    const difficulty = qb.difficulty as Difficulty;
    if (!DIFFICULTIES.includes(difficulty)) errors.push(`${n}: difficulty must be easy, medium or hard`);

    const choices = Array.isArray(qb.choices) ? qb.choices.map(str) : [];
    if (choices.length !== LIMITS.choicesPerQuestion) {
      errors.push(`${n}: needs exactly ${LIMITS.choicesPerQuestion} choices`);
    } else {
      if (choices.some((c) => !c || c.length > LIMITS.choiceMax)) errors.push(`${n}: every choice needs text (max ${LIMITS.choiceMax} chars)`);
      if (new Set(choices.map((c) => c.toLowerCase())).size !== choices.length) errors.push(`${n}: choices must be different`);
    }

    const correct = qb.correct_index;
    if (!Number.isInteger(correct) || (correct as number) < 0 || (correct as number) >= LIMITS.choicesPerQuestion) {
      errors.push(`${n}: pick exactly one correct choice`);
    }
    return { body: text, difficulty, choices, correct_index: correct as number };
  });

  return errors.length ? { ok: false, errors } : { ok: true, value: { week: week as number, title, questions } };
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// Postgres rejects malformed uuids with error 22P02 (-> 500). Check first, answer 400/404.
export const isUuid = (v: unknown): v is string => typeof v === "string" && UUID_RE.test(v);
