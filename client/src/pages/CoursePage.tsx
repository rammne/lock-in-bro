import { useEffect, useState } from 'react'
import { api, type Course, type Role, type Topic } from '../lib/api'
import { button, card } from '../ui'
import TopicForm from './TopicForm'
import QuizPage, { ScoreView } from './QuizPage'

type View = { kind: 'list' } | { kind: 'new' } | { kind: 'quiz'; topic: Topic } | { kind: 'score'; topic: Topic }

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
  if (view.kind === 'quiz') return <QuizPage topic={view.topic} onFinished={() => setView({ kind: 'score', topic: view.topic })} onBack={backToList} />
  if (view.kind === 'score') return <ScoreView topic={view.topic} onBack={backToList} />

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
                {role === 'student' && <TopicAction topic={t} onTake={() => setView({ kind: 'quiz', topic: t })} onScore={() => setView({ kind: 'score', topic: t })} />}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

function TopicAction({ topic, onTake, onScore }: { topic: Topic; onTake: () => void; onScore: () => void }) {
  const link = 'text-sm font-medium text-indigo-600 hover:underline'
  if (topic.attempt_status === 'submitted') return <button className={link} onClick={onScore}>See score</button>
  if (topic.attempt_status === 'kicked_out') return <span className="text-sm text-amber-600">Kicked out</span>
  return <button className={link} onClick={onTake}>{topic.attempt_status === 'in_progress' ? 'Resume quiz' : 'Take quiz'}</button>
}
