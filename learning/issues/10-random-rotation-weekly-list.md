---
id: 10
title: Instructor generates the random weekly rotation and sees the weekly list
status: backlog
blocked-by: [04]
timebox: 3h
prd-ref: slice 6 (first half) · US8 · FR11
---

## 🎯 Goal
When done, the instructor can press a button to randomly assign every active student a week 1-5 (group sizes differing by at most 1) and view the list per week.

## ✅ Done when
- [ ] I can demo: 12 students → groups of 3/3/2/2/2 across weeks 1-5; view each week's list; re-running does not silently overwrite existing assignments.
- [ ] Tests pass: pure `rotation` with a seeded/injected random function → deterministic split, sizes differ ≤1; late joiner goes only into upcoming weeks.
- [ ] I can explain: why the random function is injected and how the split stays balanced.

## 🚫 Out of scope
- Swap and add-flagged (issue 11)
- Grading (issue 12)
- Rebalancing when a student leaves (D-040: slot stays empty)

## Layers touched
UI: assign button, weekly list · API: assign, list-by-week · Logic: `rotation` · DB: `recitations` scheduled rows with topic_id

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Rotation rows created at assignment (state=scheduled, topic_id) | 2 | decided | D-057 |
| Balanced random split, injectable random | 2 | decided | D-004, D-033 |
| Re-run behavior | 2 | open → decide here | |

## Teaching intensity
Deliberate: you write `rotation` and its tests (a small algorithm with a DSA flavor). List UI: routine.

## Learning objectives
Shuffle (Fisher-Yates), balanced partitioning, seeded randomness for testing.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
