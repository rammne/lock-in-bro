---
id: 07
title: Leaving mid-quiz kicks the student out; instructor re-opens and the student resumes
status: backlog
blocked-by: [06]
timebox: 3h
prd-ref: slice 4 · US7 · FR7, FR8
---

## 🎯 Goal
When done, a student who confirms leaving mid-quiz is kicked out, and the instructor can re-open the quiz so the student resumes at the next unanswered question.

## ✅ Done when
- [ ] I can demo: student starts, tries to leave → warning → confirms → attempt is "kicked out" → instructor re-opens → student resumes after the question they left on, which is marked wrong.
- [ ] Tests pass: re-open writes a `reopen_events` row and the wrong answer in ONE transaction; no limit on re-opens; resume starts a fresh timer.
- [ ] I can explain: why the skipped answer and the event row must be in one transaction.

## 🚫 Out of scope
- Correcting the skipped answer to correct (issue 08)
- Limiting re-opens (D-044: none)
- Detecting lost internet automatically (timer/refresh handled by 05-06)

## Layers touched
UI: leave warning, kicked-out screen, instructor re-open button · API: leave, re-open · Logic: `quizSession` resume · DB: attempts.status, reopen_events, answers

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Skipped question always wrong, no deduct tag | 2 | decided | D-012, D-055 |
| No re-open limit; each recorded | 2 | decided | D-044, D-054 |
| Re-open + wrong answer in one transaction | 2 | decided | D-054 |

## Teaching intensity
Deliberate (transactions, state machine). If it overruns 3h at the timebox, split kick-out vs re-open.

## Learning objectives
DB transactions, attempt state machine, audit-style event tables.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
