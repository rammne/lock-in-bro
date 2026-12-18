import { describe, expect, it } from "vitest";
import { canReview, weekStatus } from "../lib/weekStatus.js";

describe("weekStatus", () => {
  it.each([
    ["draft", null, "upcoming"],
    ["draft", "submitted", "upcoming"],
    ["open", null, "open"],
    ["open", "in_progress", "in_progress"],
    ["open", "kicked_out", "kicked_out"],
    ["open", "submitted", "done"],
    ["closed", null, "closed"],
    ["closed", "in_progress", "closed"],
    ["closed", "submitted", "done"],
  ] as const)("topic %s + attempt %s -> %s", (topic, attempt, expected) => {
    expect(weekStatus(topic, attempt)).toBe(expected);
  });

  it("review only once closed (D-038)", () => {
    expect([canReview("draft"), canReview("open"), canReview("closed")]).toEqual([false, false, true]);
  });
});
