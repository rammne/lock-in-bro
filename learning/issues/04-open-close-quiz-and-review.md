---
id: 04
title: Instructor opens/closes a quiz; student sees week status and, after close, right/wrong
status: in-progress
blocked-by: [03]
timebox: 3h
prd-ref: slice 2 · US4 · FR3 (lock), FR4, FR5, FR6 (review)
---

## 🎯 Goal
When done, the instructor can open and close a week's quiz with a button, and a student sees each week as open/closed/done and, after close, their right/wrong answers and score.

## ✅ Done when
- [ ] I can demo: quiz closed → student cannot start; instructor opens → student takes it; instructor closes → student sees right/wrong + score.
- [ ] Tests pass: review endpoint refuses while open; editing a question after it has been opened is rejected; double-click on open/close does nothing twice.
- [ ] I can explain: why open/close must be atomic and what a DB constraint or conditional update does here.

## 🚫 Out of scope
- Scheduled opening, email (issue 19)
- Timer (05-06)
- Fix path for a mistaken question after opening (open, D-039)

## Layers touched
UI: open/close button, week list, review page · API: open/close, week status, review · Logic: status derivation · DB: topic open/closed state, attempt status

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Manual open/close (no schedule) | 2 | decided | D-037, D-037a |
| Questions locked once opened | 2 | decided | D-039 |
| Right/wrong shown only after close | 2 | decided | D-038 |
| How to make open/close atomic | 2 | decided (C) | D-028, D-083 |

## Teaching intensity
Week-list UI: routine. State transitions, atomicity, review gate: deliberate.

## Learning objectives
State machines, idempotent operations, authorization on read endpoints.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
