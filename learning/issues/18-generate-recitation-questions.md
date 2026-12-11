---
id: 18
title: Instructor clicks "generate" and gets editable recitation questions
status: backlog
blocked-by: [12]
timebox: 3h
prd-ref: slice 12 · US12 · FR16c
---

## 🎯 Goal
When done, the instructor can click "generate" on a recitation and get suggested questions from the OpenAI API that they can edit before use.

## ✅ Done when
- [ ] I can demo: click generate on week 2's recitation → questions appear in editable fields → edit one → save.
- [ ] Tests/checks: request payload contains only the topic and question text (no student identifiers); on API failure an error shows and manual typing still works; API key only in backend `.env`.
- [ ] I can explain: what is sent to OpenAI and what is kept out.

## 🚫 Out of scope
- AI grading (N4)
- Generating the whole question bank (N3)
- Provider fallback chain

## Layers touched
UI: generate button, editable fields, error state · API: generate endpoint · Logic: `ai/recitationQuestions` · External: OpenAI API

## ⚖️ Decisions
| Decision | Tier | Status | Ref |
|---|---|---|---|
| OpenAI API for generation, anonymous data only | 1 | decided | D-018, D-022, D-081 |
| Failure → error + manual entry | 2 | decided | D-047 |
| Deadline 2026-12-19 stretch limit | | decided | D-069 |

## Teaching intensity
Deliberate: external API errors, secrets, privacy. Button/fields: routine.

## Learning objectives
Calling external APIs, timeouts and failure handling, data minimization.

## Predictions (before building): hardest part / time estimate
_(fill in)_

## 🅿️ Parked

## Notes / what I learned (after)
