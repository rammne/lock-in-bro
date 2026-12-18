import { useEffect, useState } from 'react'
import { api, type Course, type Role, type Topic } from '../lib/api'
import { button, card } from '../ui'
import TopicForm from './TopicForm'
import QuizPage from './QuizPage'
import ReviewPage from './ReviewPage'

type View = { kind: 'list' } | { kind: 'new' } | { kind: 'quiz'; topic: Topic } | { kind: 'review'; topic: Topic }

export default function CoursePage({ course, role, onBack }: { course: Course; role: Role; onBack: () => void }) {
  const [topics, setTopics] = useState<Topic[]>([])
  const [view, setView] = useState<View>({ kind: 'list' })
  const [error, setError] = useState<string | null>(null)

  async function refresh() {
    try {
      setTopics(await api.listTopics(course.id))
    } catch (e) {
      setError((e as Error).message)
    }
  }
  useEffect(() => {
    refresh()
  }, [])

  const backToList = () => {
    setView({ kind: 'list' })
    refresh()
  }

  if (view.kind === 'new') {
    const nextWeek = Math.max(0, ...topics.map((t) => t.week)) + 1
    return <TopicForm courseId={course.id} defaultWeek={nextWeek} onDone={backToList} />
  }
  if (view.kind === 'quiz') return <QuizPage topic={view.topic} onFinished={backToList} onBack={backToList} />
  if (view.kind === 'review') return <ReviewPage topic={view.topic} onBack={backToList} />

  return (
    <div className="space-y-4">
      <button className="text-sm text-slate-600 hover:underline" onClick={onBack}>← All classes</button>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">{course.code} · {course.name}</h2>
        {role === 'instructor' && <button className={button} onClick={() => setView({ kind: 'new' })}>Add topic</button>}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}

      <section className={card}>
        <h3 className="mb-3 font-semibold">Topics</h3>
        {topics.length === 0 ? (
          <p className="text-sm text-slate-500">No topics yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {topics.map((t) => (
              <li key={t.id} className="flex items-center justify-between py-2">
                <span>
                  <span className="font-medium">Week {t.week}</span> · {t.title}
                  <span className="ml-2 text-xs text-slate-400">{t.question_count} questions</span>
                </span>
                {role === 'student' ? (
                  <TopicAction topic={t} onTake={() => setView({ kind: 'quiz', topic: t })} onReview={() => setView({ kind: 'review', topic: t })} />
                ) : (
                  <OpenCloseButton topic={t} onChanged={refresh} onError={setError} />
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

const badge = 'rounded-full px-2 py-0.5 text-xs font-medium'
const link = 'text-sm font-medium text-indigo-600 hover:underline'

// Student: what each week looks like, from the server-derived week_status.
function TopicAction({ topic, onTake, onReview }: { topic: Topic; onTake: () => void; onReview: () => void }) {
  const closedNow = topic.status === 'closed'
  switch (topic.week_status) {
    case 'upcoming':
      return <span className={`${badge} bg-slate-100 text-slate-500`}>Not open yet</span>
    case 'open':
      return <button className={link} onClick={onTake}>Take quiz</button>
    case 'in_progress':
      return <button className={link} onClick={onTake}>Resume quiz</button>
    case 'kicked_out':
      return <span className={`${badge} bg-amber-100 text-amber-700`}>Kicked out</span>
    case 'done':
      return closedNow ? (
        <button className={link} onClick={onReview}>See results</button>
      ) : (
        <span className={`${badge} bg-green-100 text-green-700`}>Done · results after close</span>
      )
    case 'closed':
      return <button className={link} onClick={onReview}>Closed · see answers</button>
    default:
      return null
  }
}

// Instructor: one button per state. Disabled while the request is in flight (UI guard);
// the server's conditional UPDATE is the real guard if two clicks still get through.
function OpenCloseButton({ topic, onChanged, onError }: { topic: Topic; onChanged: () => void; onError: (m: string) => void }) {
  const [busy, setBusy] = useState(false)
  async function run(action: 'open' | 'close') {
    if (action === 'close' && !confirm(`Close week ${topic.week}? Students can no longer answer, and they will see the right answers.`)) return
    setBusy(true)
    try {
      await (action === 'open' ? api.openTopic(topic.id) : api.closeTopic(topic.id))
      onChanged()
    } catch (e) {
      onError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }
  if (topic.status === 'draft') return <button className={button} disabled={busy} onClick={() => run('open')}>Open quiz</button>
  if (topic.status === 'open')
    return (
      <span className="flex items-center gap-3">
        <span className={`${badge} bg-green-100 text-green-700`}>Open</span>
        <button className={`${button} bg-slate-700 hover:bg-slate-800`} disabled={busy} onClick={() => run('close')}>Close quiz</button>
      </span>
    )
  return <span className={`${badge} bg-slate-100 text-slate-500`}>Closed</span>
}
