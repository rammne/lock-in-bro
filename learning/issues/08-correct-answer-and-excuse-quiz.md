---
id: 08
title: Instructor corrects a skipped answer and marks a missed quiz excused
status: backlog
blocked-by: [07]
timebox: 2h
prd-ref: slice 4b · US7 · FR8, FR9
---

## 🎯 Goal
When done, the instructor can change a skipped answer from wrong to correct and mark a student's missed quiz excused so the score is out of 40, not 50.

## ✅ Done when
- [ ] I can demo: edit a skipped answer to correct → score goes up by one; mark week 2 excused → student's quiz total shows "out of 40"; switch it back → out of 50.
- [ ] Tests pass: `scoring` with statuses correct/wrong/revoked/excluded and an excused attempt; student token gets 403 on these routes.
- [ ] I can explain: why score is computed from answers instead of stored.

## 🚫 Out of scope
- Edit history (D-056)
- Offline makeup score upload / overrides (stretch, D-035)
- Revoked answers via probe (issue 14)

## Layers touched
UI: edit-answer and excuse controls · API: update answer status, update attempt status · Logic: `scoring` · DB: answers.status, attempts.status=excused

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Missed quiz = 0 unless excused (excluded) | 2 | decided | D-034, D-053 |
| Edits overwrite, no history | 2 | decided | D-056 |

## Teaching intensity
Controls wiring: routine. `scoring` extension with excluded statuses: deliberate (you write assertions).

## Learning objectives
Derived vs stored data, edge cases in aggregates.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
