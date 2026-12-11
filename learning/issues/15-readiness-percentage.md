---
id: 15
title: After week 5, the student sees their readiness percentage
status: backlog
blocked-by: [12, 13, 14]
timebox: 3h
prd-ref: slice 9 · US13 · FR14, FR15
---

## 🎯 Goal
When done, after the week 5 quiz a student sees their readiness % = 70% of quiz % + recitation points.

## ✅ Done when
- [ ] I can demo: student with 30/50 and recitation grade 3 sees 72%; with a pending makeup they see "pending" while quiz results stay visible.
- [ ] Tests pass: `scoring.readiness` for the worked example, with excused quizzes (out of 40), revoked answers, missed recitation; not visible before week 5 closes.
- [ ] I can explain: how the 70/30 weighting works and why there is no pass/fail cutoff.

## 🚫 Out of scope
- AI weak-topic summary (issue 17)
- Showing recitation grade/flags/probe results to the student (parked in PRD)
- Pass/fail cutoff (D-026)

## Layers touched
UI: readiness card · API: student readiness endpoint (own data only) · Logic: `scoring.readiness` · DB: reads answers, attempts, recitations

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| readiness = 0.70 × quiz% + recitation points, % only | 1 | decided | D-001, D-007, D-026 |
| "pending" replaces the whole number while makeup pending | 2 | decided/assumption | D-046 |

## Teaching intensity
Deliberate: you write `readiness` and tests. Card UI: routine.

## Learning objectives
Composite calculations, ownership checks on student routes.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
