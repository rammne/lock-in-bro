---
id: 22
title: A removed or left student sends a rejoin request; approval restores their data
status: backlog
blocked-by: [21]
timebox: 2h
prd-ref: slice 14 (part 3) · US14 · FR18
---

## 🎯 Goal
When done, a student who left or was removed can send a rejoin request and, once the instructor approves, is active again with their old data.

## ✅ Done when
- [ ] I can demo: left student requests rejoin → appears in the pending list next to leave requests → approve → active with old data; decline → stays left.
- [ ] Tests pass: rejoin only from left/removed; joining by class code does not bypass it.
- [ ] I can explain: the full enrollment status lifecycle.

## 🚫 Out of scope
- Automatic rejoin
- Notifications
- Changing rotation assignments for the returning student

## Layers touched
UI: rejoin button, pending list · API: request, approve/decline · DB: enrollments.status = rejoin_requested

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Rejoin only by instructor approval | 2 | decided | D-032, D-049 |

## Teaching intensity
Routine.

## Learning objectives
Complete state lifecycle review.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked
Droppable.

## Notes / what I learned (after)
