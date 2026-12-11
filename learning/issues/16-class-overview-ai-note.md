---
id: 16
title: Instructor sees the class overview with an AI note
status: backlog
blocked-by: [04]
timebox: 3h
prd-ref: slice 10 · US11 · FR16a
---

## 🎯 Goal
When done, the instructor sees the most-missed questions and popular wrong choices per quiz, plus a short AI-written note based on those numbers.

## ✅ Done when
- [ ] I can demo: open overview for week 1 → table of most-missed questions and most-chosen wrong choices → AI note below.
- [ ] Tests pass: aggregate calculation (plain code) unit tested; AI function is swappable and returns a fallback message when the OpenAI API fails.
- [ ] I can explain: why code computes the facts and AI only writes the text (D-022).

## 🚫 Out of scope
- AI choosing flags or grades (N4)
- Per-student summary (issue 17)
- Recitation question generation (issue 18)

## Layers touched
UI: overview page · API: overview endpoint · Logic: aggregates + `ai/overview` · DB: aggregate queries over answers

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Code computes numbers; AI writes text | 1 | decided | D-022 |
| OpenAI API, one function per feature | 2 | decided | D-018, D-081 |
| Which OpenAI model | 2 | decided: `gpt-5.4`, `reasoning.effort: "none"` (both in `.env`) | D-082 |

## Teaching intensity
Deliberate (first AI integration; aggregation SQL).

## Learning objectives
GROUP BY aggregation, prompt design from structured facts, graceful degradation.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
