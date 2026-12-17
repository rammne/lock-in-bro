import { useEffect, useState } from 'react'
import { api, type Review, type Topic } from '../lib/api'
import { card } from '../ui'

// Shown only after the instructor closes the quiz (D-038). The server refuses earlier with 409.
export default function ReviewPage({ topic, onBack }: { topic: Topic; onBack: () => void }) {
  const [review, setReview] = useState<Review | null>(null)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    api.getReview(topic.id).then(setReview).catch((e: Error) => setError(e.message))
  }, [topic.id])

  return (
    <div className="space-y-4">
      <button className="text-sm text-slate-600 hover:underline" onClick={onBack}>← Topics</button>
      {error && <p className="text-red-600">{error}</p>}
      {!review && !error && <p>Loading…</p>}
      {review && (
        <>
          <div className={`${card} text-center`}>
            <p className="text-sm text-slate-500">Week {review.topic.week} · {review.topic.title}</p>
            <p className="mt-2 text-5xl font-bold">{review.score.correct} / {review.score.graded}</p>
            {review.attempt_status === null && <p className="mt-2 text-sm text-amber-600">You didn't take this quiz.</p>}
          </div>
          {review.questions.map((q) => (
            <div key={q.id} className={`${card} space-y-3`}>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Question {q.position} · {q.difficulty}</span>
                <AnswerBadge status={q.answer_status} />
              </div>
              <p className="font-medium whitespace-pre-wrap">{q.body}</p>
              <ul className="space-y-1">
                {q.choices.map((c) => {
                  const picked = c.id === q.picked_choice_id
                  const tone = c.is_correct
                    ? 'border-green-500 bg-green-50'
                    : picked
                      ? 'border-red-400 bg-red-50'
                      : 'border-slate-200'
                  return (
                    <li key={c.id} className={`rounded-lg border px-4 py-2 ${tone}`}>
                      <span className="mr-2 font-mono text-slate-400">{'ABCD'[c.position - 1]}</span>
                      {c.body}
                      {picked && <span className="ml-2 text-xs text-slate-500">(your answer)</span>}
                      {c.is_correct && <span className="ml-2 text-xs text-green-700">✓ correct</span>}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </>
      )}
    </div>
  )
}

function AnswerBadge({ status }: { status: Review['questions'][number]['answer_status'] }) {
  if (status === 'correct') return <span className="font-medium text-green-700">Right</span>
  if (status === 'wrong') return <span className="font-medium text-red-600">Wrong</span>
  if (status === null) return <span className="font-medium text-slate-500">Not answered</span>
  return <span className="font-medium text-slate-500">{status}</span>
}
