---
id: 04
title: Instructor opens/closes a quiz; student sees week status and, after close, right/wrong
status: done
blocked-by: [03]
timebox: 3h
prd-ref: slice 2 · US4 · FR3 (lock), FR4, FR5, FR6 (review)
---

## 🎯 Goal
When done, the instructor can open and close a week's quiz with a button, and a student sees each week as open/closed/done and, after close, their right/wrong answers and score.

## ✅ Done when
- [x] I can demo: quiz closed → student cannot start; instructor opens → student takes it; instructor closes → student sees right/wrong + score.
- [x] Tests pass: review endpoint refuses while open; editing a question after it has been opened is rejected; double-click on open/close does nothing twice.
- [x] I can explain: why open/close must be atomic and what a DB constraint or conditional update does here.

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
- 2026-12-18: Built at L3. 49/49 server tests green on the test project (issue 04 block: 14). Demo passed locally (draft -> open -> take -> close -> review).
- Migration 003 must be run in BOTH projects; forgetting the test project shows up as `42703 column topics.status does not exist`.
- Stale `server/dist/tests` were being picked up by vitest; now excluded in `vitest.config.ts`.
- Breaking API change: submit returns `{submitted:true}` (no score); `/score` removed, `/review` replaces it after close (D-038). Deploy client AND API together.
- Learned: check-then-act race. One conditional UPDATE = check + write in one statement; the 2nd request waits on the row lock, re-checks WHERE, matches 0 rows. Only the `changed:true` request may do side effects (email in issue 19).
