---
id: 21
title: Instructor removes a student and re-admits them with data preserved
status: backlog
blocked-by: [20]
timebox: 2h
prd-ref: slice 14 (part 2) · US14 · FR18
---

## 🎯 Goal
When done, the instructor can remove a student and later re-admit them, and their old quiz and recitation data reappears.

## ✅ Done when
- [ ] I can demo: remove student A → they lose access; re-admit → they see their old scores.
- [ ] Tests pass: removed student gets 403 on class routes; removed students are excluded from new rotation assignment; no data deleted.
- [ ] I can explain: how status filters keep removed students out of lists without deleting rows.

## 🚫 Out of scope
- Student-initiated rejoin request (issue 22)
- Hard delete of data
- Email notifications

## Layers touched
UI: remove/re-admit buttons · API: remove, re-admit, status check middleware · DB: enrollments.status

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Soft removal, data kept | 2 | decided | D-031, D-032 |

## Teaching intensity
Routine.

## Learning objectives
Authorization based on membership status.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked
Droppable beyond a simple remove.

## Notes / what I learned (after)
