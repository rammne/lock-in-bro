---
id: 05
title: Server rejects late answers, scores unanswered as wrong, records time per answer
status: backlog
blocked-by: [04]
timebox: 3h
prd-ref: slice 3 (first half) · US5 · FR6
---

## 🎯 Goal
When done, the server alone decides whether an answer is on time, rejects late lock-ins (even from a modified browser), and records how long each answer took.

## ✅ Done when
- [ ] I can demo: send a lock-in 200 s after a question was served → rejected and the question is wrong; send one within the limit (or ≤2 s grace) → accepted with `time_taken` stored.
- [ ] Tests pass (unit, injectable clock): easy 45 s / medium 75 s / hard 120 s limits, grace boundary, late = wrong, answering twice rejected.
- [ ] I can explain: why the server clock, not the browser's, is the authority.

## 🚫 Out of scope
- Countdown UI and "Next question" button (issue 06)
- Suspicious flag (issue 09)
- Closing a stalled attempt (covered in 06 / 04 close rules)

## Layers touched
API: serve question (stamps start time), lock-in endpoint · Logic: `quizSession` module · DB: question served-at timestamp, answers.time_taken/status

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Per-question limits by difficulty (assumed values, config) | 2 | decided/assumption | D-011 |
| Server clock decides; 2 s hidden grace, configurable | 2 | decided | D-028, D-064 |
| Where the question start time is stored | 2 | open → decide here | |

## Teaching intensity
Deliberate throughout (core riskiest logic). You write `quizSession` timing logic and the test assertions.

## Learning objectives
Time as an injectable dependency, race conditions (timer vs submit), UNIQUE(attempt, question).

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
