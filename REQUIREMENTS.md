## 1. What am I building? (2-3 sentences)

Lock In Bro is an AI-integrated web app that helps students prepare for my scenario-based (Bloom's Taxonomy) exams. Every week of a term, students take a timed 10-item quiz drawn from a mock version of the real exam, and I verify their understanding through an in-class recitation. By Week 5 they have covered 50 items, and the app shows each student a readiness percentage (70% quiz, 30% recitation) before the Week 6 exam.

## 2. Who is it for, and what problem does it solve?

- **Primary users:** Instructors (me first) who create classes, run quizzes and conduct recitations.
- **Secondary users:** Students who join classes via a class code.
- **Problem:** Students prepare the way they did in high school, by memorizing terms and studying at surface level. My exams are scenario-based, so this catches them off guard and the failure rate is high.
- **How it helps:** It exposes students to exam-style questions from Week 1 instead of Week 5. Recitation proves they understand their answers and didn't just guess or copy. It also tells me and them where they are weak while there's still time to fix it.

## 3. What must it do? (bullets, most important first)

1. Instructors create classes and students join via class code.
2. Instructors enter and manage weekly quizzes (10 MCQ items per topic, 5 topics per term, 50 items total, based on the original exam) and open a quiz when ready.
3. Students get an email notification when a quiz opens.
4. Students take the quiz with a timer, and the app records time spent per question.
5. Before submitting each answer, students mark "sure" or "not sure" (to be refined, see Q7).
6. Auto-scoring, with results stored per student, per question and per topic.
7. AI-assisted recitation:
   - Suggests 3-5 students to recite, based on their top 3 items by answer speed.
   - Generates recitation questions for each student.
   - Skips items already used for another student, so recitation questions don't repeat.
   - Instructor records a 0-3 recitation score in the app.
8. AI post-quiz overview:
   - Class level: which questions and topics got the most incorrect answers.
   - Student level: strongest and weakest student for that quiz, plus probing questions.
9. After the Week 5 quiz, show each student a readiness percentage (70% quiz, 30% recitation).
10. AI readiness summary for each student covering their weak topics.
11. Separate dashboards for instructors and students.

## 4. What is it NOT? (out of scope for now)

_(suggested, confirm these)_

- Not the actual exam. The Week 6 exam stays outside the app.
- Not an AI question generator. I write the questions and the AI only analyzes results and drafts recitation questions.
- Not a full LMS (no gradebook, attendance or content hosting).
- Not an AI proctoring or anti-cheating system. Recitation is the verification method.
- No native mobile app (a responsive web app only).
- No spaced-repetition scheduling in v1. The sure/not-sure data is only for diagnosing difficulty.

## 5. Constraints (stack, deadline, hosting, things I must/must not use)

- **Platform:** Web application, AI-integrated, with email notifications and role-based login (instructor/student).
- **Stack, hosting, AI provider:** Not decided yet.
- **Deadline:** Not set. Ideally ready before Week 1 of the next term, since the whole system depends on starting at Week 1. Date TBD.
- **Budget:** TBD (AI API costs and email sending need a cap).
- **Data privacy:** Student names, emails and scores are stored, so check the school's data and privacy rules.
- **Content security:** The quiz items come from my real exam, so access must be restricted to enrolled students and the instructor.

## 6. What does "done" / success look like?

**Done (v1 works end to end):**

- I can create a class, share a code, and students can join.
- I can load a 10-item quiz, open it, and students get an email.
- Students complete a timed quiz with sure/not-sure ratings, and I see their results.
- The AI suggests recitation students and questions without repeats, and I can log 0-3 scores.
- After Week 5, every student sees a readiness percentage and a weak-topic summary.

**Success (does it work?):**

- The term's failure rate drops compared with my previous terms (I need the baseline number).
- Most students complete the weekly quizzes.
- Students' readiness percentage roughly predicts how they do on the real exam.
- Recitation and review take me less prep time than doing it by hand.

## 7. What am I unsure about? (questions, risks, things I don't know yet)

**Open design questions**

- **Sure/not sure:** SM-2 schedules repeat reviews, which doesn't fit a 5-week sequence. A better use may be combining correctness, confidence and time:
  - Sure + correct = solid.
  - Not sure + correct = shaky or lucky guess.
  - Sure + wrong = misconception (the most useful signal for scenario-based exams).
  - Not sure + wrong = known gap.
    Let's discuss whether to use this instead of SM-2.
- **Recitation selection:** What does "top 3 items based on how fast they answered" mean? Fastest correct answers (possible guessing or copying)? Slowest? Fastest on the hardest items? This changes the logic.
- **The 30% recitation score:** Only 3-5 students recite per quiz, so most students may never get a recitation score. How does their readiness get computed? Do I need to ensure everyone recites at least once?
- **Converting scores:** How does a 0-3 recitation score become a percentage, and is it averaged across weeks?
- **Time-based ranking:** How do I keep timing fair across slow readers, bad connections, or students who leave the tab open?

**Risks**

- Mock questions that are too close to the real exam could let students memorize the answers and defeat the purpose.
- The AI could generate weak or off-level recitation questions, so I should review them before use.
- Email delivery (spam folders, school email domains).
- Students sharing answers during the quiz, since recitation is the only safeguard.
- Cost and reliability of the AI API.

**Don't know yet**

- Tech stack, hosting and deadline.
- Class sizes and number of classes, which affects cost and performance.
- Whether other instructors will use this later (multi-instructor support).
- Whether students can retake quizzes or see correct answers after submitting.
