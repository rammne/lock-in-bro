---
id: 13
title: Instructor marks a recitation missed or excused and sees the makeup list
status: backlog
blocked-by: [12]
timebox: 2h
prd-ref: slice 7 (second half) · US10 · FR14
---

## 🎯 Goal
When done, the instructor can mark a recitation missed (0 points) or excused, and excused ones appear under "makeup recitations" until done.

## ✅ Done when
- [ ] I can demo: mark student A missed → 0 points; mark B excused → B appears in the makeup list with no penalty; grade B later → leaves the list.
- [ ] Tests pass: state transitions scheduled→missed/excused/done; instructor can edit state; student token gets 403.
- [ ] I can explain: how "pending" makeups relate to the readiness display later (issue 15).

## 🚫 Out of scope
- Readiness "pending" display (issue 15)
- Scheduling the makeup session date
- Overrides (stretch)

## Layers touched
UI: state buttons, makeup list · API: set state, list makeups · DB: recitations.state

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Missed = 0; excused → makeup, no penalty while pending | 2 | decided | D-006 |
| State editable, overwrite | 2 | decided | D-053, D-056 |

## Teaching intensity
Routine (follows the pattern from issue 12).

## Learning objectives
Enum state modeling.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
