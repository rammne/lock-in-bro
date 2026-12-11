---
id: 06
title: Student sees a per-question countdown; at zero lock-in disables and "Next question" appears
status: backlog
blocked-by: [05]
timebox: 2h
prd-ref: slice 3 (second half) · US5 · FR6
---

## 🎯 Goal
When done, a student sees a countdown for each question, and when it hits zero the lock-in button is disabled and they press "Next question" to continue.

## ✅ Done when
- [ ] I can demo: let a timer run out → lock-in disabled → press Next → next question starts a fresh timer; the missed question shows as wrong afterwards.
- [ ] Tests/checks: refreshing the page does not give extra time (remaining time comes from the server); a stalled attempt's unanswered questions become wrong when the instructor closes the quiz.
- [ ] I can explain: why the browser countdown is cosmetic and the server is the real limit.

## 🚫 Out of scope
- Whole-quiz timer (D-062)
- Kick-out / re-open (issue 07)
- Visual polish/animations

## Layers touched
UI: countdown, disabled state, Next button · API: remaining-time info with the question, "next" endpoint, close marks unanswered wrong · Logic: `quizSession`

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| Disable at zero; Next starts the next timer | 2 | decided/assumption | D-061 |
| Per-question timers only | 2 | decided | D-062 |

## Teaching intensity
Countdown component: routine. Server-derived remaining time and the close-time rule: deliberate.

## Learning objectives
Client vs server truth, `setInterval` drift, React effects cleanup.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
