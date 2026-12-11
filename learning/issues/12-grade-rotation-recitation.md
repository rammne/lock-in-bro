---
id: 12
title: Instructor grades a rotation recitation 0-3 (questions typed manually)
status: backlog
blocked-by: [10]
timebox: 3h
prd-ref: slice 7 (first half) · US9 · FR12
---

## 🎯 Goal
When done, the instructor can enter 3 questions for a rotation recitation, grade it 0-3, and see the recitation points that grade is worth.

## ✅ Done when
- [ ] I can demo: open a scheduled recitation → type 3 questions → give grade 2 → state becomes done and points show 18.
- [ ] Tests pass: points table 3→30, 2→18, 1→8, 0→0 lives in one place (`scoring`), unit tested; score only allowed when state=done.
- [ ] I can explain: the accepted cost that a grade of 3 lifts almost everyone (D-042).

## 🚫 Out of scope
- AI-generated questions (issue 18)
- Missed/excused (issue 13)
- Probes (issue 14)

## Layers touched
UI: recitation page with questions and grade · API: save questions, grade · Logic: `scoring` point table · DB: recitation_questions, recitations.score/state

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Grade 0-3 → 30/18/8/0 points | 2 | decided | D-007, D-042 |
| 3 questions per recitation (assumption) | 2 | decided/assumption | D-019, D-020 |

## Teaching intensity
Form: routine. Points table in `scoring` and its tests: deliberate.

## Learning objectives
Single source of truth for constants, state-dependent validation.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
