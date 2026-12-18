// Pure status derivation: what a STUDENT sees for one week, from two stored facts.
// Stored: topic.status (instructor's state machine) + the student's attempt status.
// Derived (never stored, so it can't drift out of sync): the label on the week list.

export type TopicStatus = "draft" | "open" | "closed";
export type AttemptStatus = "in_progress" | "kicked_out" | "submitted";
export type WeekStatus = "upcoming" | "open" | "in_progress" | "kicked_out" | "done" | "closed";

/**
 * | topic \ attempt | none        | in_progress | kicked_out | submitted |
 * | draft           | upcoming    | upcoming*   | upcoming*  | upcoming* |
 * | open            | open        | in_progress | kicked_out | done      |
 * | closed          | closed      | closed      | closed     | done      |
 * (* impossible: a draft can't be started, but we still answer safely.)
 * Once closed, anything not submitted is just "closed" — review is still available.
 */
export function weekStatus(topic: TopicStatus, attempt: AttemptStatus | null): WeekStatus {
  if (topic === "draft") return "upcoming";
  if (attempt === "submitted") return "done";
  if (topic === "closed") return "closed";
  return attempt ?? "open";
}

/** Review (right/wrong) is shown only after the instructor closes the quiz (D-038). */
export const canReview = (topic: TopicStatus) => topic === "closed";
