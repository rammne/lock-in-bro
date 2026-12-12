// Pure scoring: no DB, no Express. Same input -> same output, so it is trivially unit-testable
// and every screen (score page, readiness later) computes the score the same way.

export type AnswerStatus = "correct" | "wrong" | "revoked" | "excluded";

export interface Score {
  correct: number; // answers with status "correct"
  graded: number; // questions that count: all questions minus excluded ones (D-014)
}

/**
 * questionCount = questions in the topic. statuses = one per answered question.
 * Unanswered questions count as wrong (they stay in `graded`).
 * Revoked counts as wrong (D-005); excluded leaves the denominator (D-014).
 */
export function scoreAttempt(questionCount: number, statuses: readonly AnswerStatus[]): Score {
  if (!Number.isInteger(questionCount) || questionCount < 0) {
    throw new RangeError(`questionCount must be a non-negative integer, got ${questionCount}`);
  }
  if (statuses.length > questionCount) {
    throw new RangeError(`${statuses.length} answers for only ${questionCount} questions`);
  }
  let correct = 0;
  let excluded = 0;
  for (const s of statuses) {
    if (s === "correct") correct++;
    else if (s === "excluded") excluded++;
  }
  return { correct, graded: questionCount - excluded };
}
