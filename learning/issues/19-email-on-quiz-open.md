---
id: 19
title: Students get an email when the instructor opens a quiz
status: backlog
blocked-by: [04]
timebox: 2h
prd-ref: slice 13 · US6 · FR17
---

## 🎯 Goal
When done, pressing "open" on a quiz sends one email to the class announcing it.

## ✅ Done when
- [ ] I can demo: press open → every enrolled student's inbox gets one email; pressing open twice sends no second email.
- [ ] Tests pass: sending failure does not stop the quiz from opening and is not retried.
- [ ] I can explain: why email is best-effort and how the double-send is prevented.

## 🚫 Out of scope
- Scheduled opening (dropped, D-037a)
- Retries/queues
- Reminders

## Layers touched
UI: none new · API: hook into open · Logic: email sender function · External: email service

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Best-effort, no retry | 2 | decided | D-048 |
| Email service | 2 | open → decide here | FR17 |

## Teaching intensity
Routine after the service choice (that decision is Tier 2).

## Learning objectives
Idempotency, side effects after a state change.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked
Droppable if time runs out.

## Notes / what I learned (after)
