import { describe, expect, it } from "vitest";
import { isUuid, parseTopicInput } from "../lib/topicInput.js";

const q = { body: " What is 2+2? ", difficulty: "easy", choices: ["3", "4", "5", "6"], correct_index: 1 };

describe("parseTopicInput (pure)", () => {
  it("accepts a valid topic and trims text", () => {
    const r = parseTopicInput({ week: 1, title: " Arrays ", questions: [q] });
    expect(r.ok && r.value.title).toBe("Arrays");
    expect(r.ok && r.value.questions[0].body).toBe("What is 2+2?");
  });

  it("collects every error instead of stopping at the first", () => {
    const r = parseTopicInput({ week: 0, title: "", questions: [{ ...q, difficulty: "insane", choices: ["a", "a", "b", "c"] }] });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors).toHaveLength(4); // week, title, difficulty, duplicate choices
  });

  it("rejects 3 choices and a missing correct answer", () => {
    const r = parseTopicInput({ week: 1, title: "T", questions: [{ ...q, choices: ["a", "b", "c"], correct_index: undefined }] });
    expect(!r.ok && r.errors).toEqual(["question 1: needs exactly 4 choices", "question 1: pick exactly one correct choice"]);
  });

  it("rejects an empty or missing questions array", () => {
    expect(parseTopicInput({ week: 1, title: "T", questions: [] }).ok).toBe(false);
    expect(parseTopicInput(undefined).ok).toBe(false);
  });
});

describe("isUuid", () => {
  it("checks format", () => {
    expect(isUuid("6f1c1b8e-2a4b-4c1d-9e8f-0123456789ab")).toBe(true);
    expect(isUuid("1; DROP TABLE x")).toBe(false);
  });
});
