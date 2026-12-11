---
id: 09
title: Instructor sees suspicious (too-fast) answers after a quiz closes
status: backlog
blocked-by: [05, 04]
timebox: 2h
prd-ref: slice 5 · US11 · FR10
---

## 🎯 Goal
When done, after a quiz closes the instructor sees which answers were suspiciously fast, with only correct flagged answers marked as probe-able.

## ✅ Done when
- [ ] I can demo: close a quiz where one student answered in 3 s on a 75 s question → it appears in the flagged list; a wrong fast answer is listed but not probe-able.
- [ ] Tests pass: pure `flags` module (time < X% of the question's limit, X=20% config), boundary at exactly 20%.
- [ ] I can explain: why flags are computed, not stored, and the false-positive trade-off.

## 🚫 Out of scope
- Starting a probe (issue 14)
- AI deciding flags (N4)
- Tuning the 20% threshold (needs real data)

## Layers touched
UI: flagged list · API: flagged-answers endpoint (instructor only) · Logic: `flags` · DB: read answers.time_taken + question difficulty

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Rule: time < 20% of limit, config | 2 | decided/assumption | D-016 |
| Computed, no stored column | 2 | decided | D-052 |
| Only correct flagged answers probe-able | 2 | decided | D-017 |

## Teaching intensity
Mostly deliberate but small: you write `flags` and its tests. Listing UI: routine.

## Learning objectives
Pure function design, config over magic numbers.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
