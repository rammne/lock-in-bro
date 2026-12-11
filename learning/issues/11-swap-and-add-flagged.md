---
id: 11
title: Instructor swaps students between weeks and adds flagged students to the list
status: backlog
blocked-by: [10, 09]
timebox: 2h
prd-ref: slice 6 (second half) · US8 · FR11, FR13
---

## 🎯 Goal
When done, the instructor can swap two students' rotation weeks and add a flagged student to a week's recitation list.

## ✅ Done when
- [ ] I can demo: swap student A (week 1) with B (week 3) → both lists update; add a student with a flagged correct answer → appears on the list as a probe entry.
- [ ] Tests pass: swap is atomic (both or neither); only correct flagged answers can be added as probes; student token gets 403.
- [ ] I can explain: how a probe row differs from a rotation row (answer_id vs topic_id, CHECK constraint).

## 🚫 Out of scope
- Running the probe / pass-fail (issue 14)
- Flagged student whose rotation week is the same week (open, FR13)
- Auto-suggesting who to probe

## Layers touched
UI: swap and add-flagged controls · API: swap, add probe · DB: recitations (CHECK exactly one of topic_id/answer_id)

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Probe row = answer_id set, topic_id empty | 2 | decided | D-051, D-057 |
| Same-week rotation + probe | 2 | open → decide here | D-008 |

## Teaching intensity
Routine controls; the CHECK constraint and swap atomicity are deliberate.

## Learning objectives
CHECK constraints, atomic swaps in a transaction.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
