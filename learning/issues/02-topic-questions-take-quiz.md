---
id: 02
title: Add a topic with 10 questions and take the quiz to see the score
status: in-progress
blocked-by: [01]
timebox: 3h
prd-ref: slice 0b · US2, US5 (no timer) · FR3, FR6, FR9
---

## 🎯 Goal
When done, an instructor can enter a topic with 10 questions through a form, and a student can take that quiz and see their score.

## ✅ Done when
- [ ] I can demo: instructor adds a topic (week 1) + 10 questions (text, 4 choices, 1 correct, difficulty) → student opens the quiz, answers all 10, sees "x / 10".
- [x] Tests pass: the quiz API response contains no `is_correct`; a student cannot call the question-creation route; score computed by the pure `scoring` module (unit test).
- [ ] I can explain: why correctness is checked on the server and why score is computed, not stored.

## 🚫 Out of scope
- Timer, open/close, kick-out (issues 04-07)
- Editing/locking questions after opening (D-039 behavior comes with issue 04)
- Right/wrong review screen (issue 04)

## Layers touched
UI: question form, quiz page, score page · API: create topic/question, get quiz, save answer, get score · Logic: `scoring` module · DB: topics, questions, choices, attempts, answers

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Schema: topics → questions → choices(is_correct) | 1 | decided | D-015 |
| Score = correct / graded, computed from answers | 2 | decided | D-005, D-014 |
| Correct answer never sent to the browser | 2 | decided | D-036 |
| Question form validation limits | 2 | decided in code (not an ADR): week 1-52, title ≤200, 1-20 questions, text ≤2000, exactly 4 distinct choices ≤500, 1 correct — `server/src/lib/topicInput.ts` LIMITS | D-065 |

## Teaching intensity
Form CRUD wiring: routine. Schema, the scoring module, server-side answer checking: deliberate (you write scoring + its test assertions).

## Learning objectives
Relational schema, foreign keys, pure functions and unit tests, never trusting the client.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked
- Topic creation is 3 inserts with a compensating delete, not a DB transaction (RPC would make it atomic). Revisit if partial topics ever appear.
- Lock-in response hides right/wrong (review = issue 04).
- Extra Issue 02 test edge cases: POST /answers after submit -> 409, non-owner instructor -> 403 on POST /courses/:id/topics, mid-quiz resume answered_question_ids, POST /submit idempotency (and guard kicked_out in POST /submit when Issue 07 lands).

## Notes / what I learned (after)
- 2026-12-12: Built at L3. 30/30 server tests green on the test project (scoring 7, topicInput 5, topics API 8, issue 01 10).
- Migration 002 must be run in BOTH projects; a missing table shows up as PGRST205 "not in the schema cache".
