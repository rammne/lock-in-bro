import { useState, type FormEvent } from 'react'
import { api, type Difficulty, type NewQuestion } from '../lib/api'
import { button, card, input } from '../ui'

const emptyQuestion = (): NewQuestion => ({ body: '', difficulty: 'medium', choices: ['', '', '', ''], correct_index: -1 })
const MAX_QUESTIONS = 20

export default function TopicForm({ courseId, defaultWeek, onDone }: { courseId: string; defaultWeek: number; onDone: () => void }) {
  const [week, setWeek] = useState(defaultWeek)
  const [title, setTitle] = useState('')
  const [questions, setQuestions] = useState<NewQuestion[]>(() => Array.from({ length: 10 }, emptyQuestion))
  const [errors, setErrors] = useState<string[]>([])
  const [busy, setBusy] = useState(false)

  // Immutable update of one question (React needs a new array/object to re-render).
  const patch = (i: number, change: Partial<NewQuestion>) =>
    setQuestions((qs) => qs.map((q, j) => (j === i ? { ...q, ...change } : q)))
  const setChoice = (i: number, c: number, value: string) =>
    patch(i, { choices: questions[i].choices.map((old, k) => (k === c ? value : old)) })

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    // Quick client-side check for UX only; the server re-validates everything (never trust the client).
    const missing = questions.map((q, i) => (q.correct_index < 0 ? `question ${i + 1}: pick the correct choice` : null)).filter(Boolean) as string[]
    if (missing.length) return setErrors(missing)
    setBusy(true)
    setErrors([])
    try {
      await api.createTopic(courseId, { week, title, questions })
      onDone()
    } catch (err) {
      setErrors((err as Error).message.split('; '))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <button type="button" className="text-sm text-slate-600 hover:underline" onClick={onDone}>← Cancel</button>
      <div className={`${card} flex gap-2`}>
        <label className="w-28">
          <span className="text-xs text-slate-500">Week</span>
          <input className={input} type="number" min={1} max={52} value={week} onChange={(e) => setWeek(Number(e.target.value))} required />
        </label>
        <label className="flex-1">
          <span className="text-xs text-slate-500">Topic title</span>
          <input className={input} maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>
      </div>

      {questions.map((q, i) => (
        <fieldset key={i} className={`${card} space-y-2`}>
          <div className="flex items-center justify-between">
            <legend className="font-semibold">Question {i + 1}</legend>
            <div className="flex items-center gap-3">
              <select className="rounded-lg border border-slate-300 px-2 py-1 text-sm" value={q.difficulty} onChange={(e) => patch(i, { difficulty: e.target.value as Difficulty })}>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
              {questions.length > 1 && (
                <button type="button" className="text-sm text-red-600 hover:underline" onClick={() => setQuestions((qs) => qs.filter((_, j) => j !== i))}>Remove</button>
              )}
            </div>
          </div>
          <textarea className={input} rows={2} maxLength={2000} placeholder="Question text" value={q.body} onChange={(e) => patch(i, { body: e.target.value })} required />
          {q.choices.map((choice, c) => (
            <label key={c} className="flex items-center gap-2">
              <input type="radio" name={`correct-${i}`} checked={q.correct_index === c} onChange={() => patch(i, { correct_index: c })} title="Correct answer" />
              <input className={input} maxLength={500} placeholder={`Choice ${'ABCD'[c]}`} value={choice} onChange={(e) => setChoice(i, c, e.target.value)} required />
            </label>
          ))}
          <p className="text-xs text-slate-400">Select the radio button next to the correct choice.</p>
        </fieldset>
      ))}

      {questions.length < MAX_QUESTIONS && (
        <button type="button" className="text-sm font-medium text-indigo-600 hover:underline" onClick={() => setQuestions((qs) => [...qs, emptyQuestion()])}>+ Add question</button>
      )}
      {errors.length > 0 && (
        <ul className="list-disc pl-5 text-sm text-red-600">{errors.map((e) => <li key={e}>{e}</li>)}</ul>
      )}
      <button className={button} disabled={busy}>{busy ? 'Saving…' : `Save topic (${questions.length} questions)`}</button>
    </form>
  )
}
