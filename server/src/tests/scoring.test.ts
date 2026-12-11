import { describe, expect, it } from "vitest";
import { scoreAttempt } from "../lib/scoring.js";

describe("scoreAttempt (pure)", () => {
  it("counts correct answers out of all questions", () => {
    expect(scoreAttempt(10, ["correct", "correct", "wrong", "correct"])).toEqual({ correct: 3, graded: 10 });
  });

  it("unanswered questions count as wrong (stay graded)", () => {
    expect(scoreAttempt(10, [])).toEqual({ correct: 0, graded: 10 });
  });

  it("revoked counts as wrong (D-005)", () => {
    expect(scoreAttempt(10, ["correct", "revoked"])).toEqual({ correct: 1, graded: 10 });
  });

  it("excluded removes the question from the denominator (D-014: out of 9)", () => {
    expect(scoreAttempt(10, ["correct", "excluded"])).toEqual({ correct: 1, graded: 9 });
  });

  it("perfect score", () => {
    expect(scoreAttempt(3, ["correct", "correct", "correct"])).toEqual({ correct: 3, graded: 3 });
  });

  it("rejects more answers than questions", () => {
    expect(() => scoreAttempt(1, ["correct", "wrong"])).toThrow(RangeError);
  });

  it("rejects a bad question count", () => {
    expect(() => scoreAttempt(-1, [])).toThrow(RangeError);
    expect(() => scoreAttempt(2.5, [])).toThrow(RangeError);
  });
});
