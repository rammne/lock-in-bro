---
id: 17
title: Student sees an AI weak-topic summary with their readiness
status: backlog
blocked-by: [15, 16]
timebox: 2h
prd-ref: slice 11 · US13 · FR16b
---

## 🎯 Goal
When done, a student sees a short AI-written summary of their weak topics next to their readiness %.

## ✅ Done when
- [ ] I can demo: student with low week 3 score sees a summary naming week 3; the summary mentions no other student.
- [ ] Tests pass: per-topic facts computed in code; endpoint returns only the caller's own data; fallback text if the OpenAI API fails.
- [ ] I can explain: what data is sent to the model and why no identifiers are included.

## 🚫 Out of scope
- Recommendations of study material
- Recitation question generation (issue 18)
- Chat interface

## Layers touched
UI: summary card · API: own-summary endpoint · Logic: per-topic stats + `ai/summary` · DB: reads

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Code-computed facts → OpenAI API text | 2 | decided | D-022, D-081 |

## Teaching intensity
Routine (mirrors issue 16's pattern).

## Learning objectives
Reusing a pattern; ownership checks.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
