---
id: 20
title: Student requests to leave a class; instructor approves or declines
status: backlog
blocked-by: [01]
timebox: 2h
prd-ref: slice 14 (part 1) · US14 · FR18
---

## 🎯 Goal
When done, a student can request to leave their class and the instructor can approve or decline from a pending-requests list.

## ✅ Done when
- [ ] I can demo: student requests leave → status leave_requested → instructor approves → status left (data kept); another request declined → back to active.
- [ ] Tests pass: a student cannot set status to left directly; non-instructor gets 403.
- [ ] I can explain: why leaving is a soft status change, not a delete.

## 🚫 Out of scope
- Remove / re-admit (issue 21)
- Rejoin requests (issue 22)
- Rebalancing rotation (D-040)

## Layers touched
UI: request button, pending list · API: request, approve, decline · DB: enrollments.status + status_date

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Students can only request leaving | 2 | decided | D-043 |
| Soft status + date | 2 | decided | D-031, D-032 |

## Teaching intensity
Routine (status updates), with the allowed-transitions rule as a short deliberate bit.

## Learning objectives
Soft deletes, allowed state transitions.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked
Droppable.

## Notes / what I learned (after)
