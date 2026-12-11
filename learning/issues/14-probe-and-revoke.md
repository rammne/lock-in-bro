---
id: 14
title: Instructor probes a flagged correct answer; a fail revokes it
status: backlog
blocked-by: [11, 08]
timebox: 3h
prd-ref: slice 8 · US9 · FR13
---

## 🎯 Goal
When done, the instructor can record pass/fail for a probe on a flagged correct answer, and a fail turns that answer into `revoked` so the score drops.

## ✅ Done when
- [ ] I can demo: probe student A's flagged answer → fail → answer status revoked → quiz score down by one; probe B → pass → no change.
- [ ] Tests pass: revoked counts as wrong in `scoring`; probe never changes recitation points; only correct flagged answers can be probed.
- [ ] I can explain: why probe results and rotation points are kept separate (D-005).

## 🚫 Out of scope
- Probe question generation by AI
- Enforcing 1-2 questions per probe (guide only)
- Undo history (D-056)

## Layers touched
UI: probe pass/fail control · API: record probe · Logic: `scoring` revoked · DB: recitations(answer_id, passed), answers.status

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Single pass/fail by instructor judgment | 2 | decided | D-045 |
| Fail → revoked; pass → no change | 2 | decided | D-005 |
| Pass/fail and revoke in one transaction | 2 | open → decide here | |

## Teaching intensity
Deliberate (cross-table consistency); controls routine.

## Learning objectives
Cross-table consistency, transactions, modeling a "tombstone" status.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
