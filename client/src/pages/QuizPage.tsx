import { useEffect, useState, type ReactNode } from 'react'
import { api, type Quiz, type Score, type Topic } from '../lib/api'
import { button, card } from '../ui'

// One question at a time. Each "Lock in" is saved on the server immediately, so a refresh resumes
// at the first unanswered question. The browser never learns which choice is correct.
export default function QuizPage({ topic, onFinished, onBack }: { topic: Topic; onFinished: () => void; onBack: () => void }) {
  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api
      .getQuiz(topic.id)
      .then((q) => {
        setQuiz(q)
        const answered = new Set(q.answered_question_ids)
        const firstOpen = q.questions.findIndex((x) => !answered.has(x.id))
        setIndex(firstOpen === -1 ? q.questions.length : firstOpen)
      })
      .catch((e: Error) => setError(e.message))
  }, [topic.id])

  async function finish() {
    setBusy(true)
    try {
      await api.submit(topic.id)
      onFinished()
    } catch (e) {
      setError((e as Error).message)
      setBusy(false)
    }
  }

  async function lockIn() {
    if (!quiz || !picked) return
    setBusy(true)
    setError(null)
    try {
      await api.lockIn(topic.id, quiz.questions[index].id, picked)
      setPicked(null)
      setIndex((i) => i + 1)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  if (error && !quiz) return <Back onBack={onBack}><p className="text-red-600">{error}</p></Back>
  if (!quiz) return <p>Loading…</p>

  const total = quiz.questions.length
  if (index >= total) {
    return (
      <Back onBack={onBack}>
        <div className={`${card} space-y-3 text-center`}>
          <p>All {total} answers locked in.</p>
          <button className={button} onClick={finish} disabled={busy}>Submit quiz</button>
          {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
      </Back>
    )
  }

  const q = quiz.questions[index]
  return (
    <Back onBack={onBack}>
      <div className={`${card} space-y-4`}>
        <div className="flex justify-between text-sm text-slate-500">
          <span>Week {quiz.topic.week} · {quiz.topic.title}</span>
          <span>Question {index + 1} / {total} · {q.difficulty}</span>
        </div>
        <p className="text-lg font-medium whitespace-pre-wrap">{q.body}</p>
        <div className="space-y-2">
          {q.choices.map((c) => (
            <button
              key={c.id}
              onClick={() => setPicked(c.id)}
              className={`w-full rounded-lg border px-4 py-3 text-left ${picked === c.id ? 'border-indigo-600 bg-indigo-50' : 'border-slate-300 hover:bg-slate-50'}`}
            >
              <span className="mr-2 font-mono text-slate-400">{'ABCD'[c.position - 1]}</span>
              {c.body}
            </button>
          ))}
        </div>
        <button className={button} onClick={lockIn} disabled={!picked || busy}>Lock in</button>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    </Back>
  )
}

export function ScoreView({ topic, onBack }: { topic: Topic; onBack: () => void }) {
  const [score, setScore] = useState<Score | null>(null)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    api.getScore(topic.id).then(setScore).catch((e: Error) => setError(e.message))
  }, [topic.id])

  return (
    <Back onBack={onBack}>
      <div className={`${card} text-center`}>
        <p className="text-sm text-slate-500">Week {topic.week} · {topic.title}</p>
        {error ? <p className="text-red-600">{error}</p> : score ? <p className="mt-2 text-5xl font-bold">{score.correct} / {score.graded}</p> : <p>Loading…</p>}
      </div>
    </Back>
  )
}

function Back({ onBack, children }: { onBack: () => void; children: ReactNode }) {
  return (
    <div className="space-y-4">
      <button className="text-sm text-slate-600 hover:underline" onClick={onBack}>← Topics</button>
      {children}
    </div>
  )
}
