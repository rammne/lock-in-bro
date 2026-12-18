import { supabase } from './supabase'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

export type Role = 'student' | 'instructor'
export interface Me { id: string; email?: string; u_role: Role }
export interface Course { id: string; name: string; code: string; join_code?: string }
export interface JoinResult { course: Course; alreadyEnrolled: boolean }

export type Difficulty = 'easy' | 'medium' | 'hard'
export type AttemptStatus = 'in_progress' | 'kicked_out' | 'submitted'
export type TopicStatus = 'draft' | 'open' | 'closed'
// What the student's week list shows; derived on the server (lib/weekStatus.ts).
export type WeekStatus = 'upcoming' | 'open' | 'in_progress' | 'kicked_out' | 'done' | 'closed'
export interface Topic {
  id: string
  week: number
  title: string
  status: TopicStatus
  question_count: number
  attempt_status?: AttemptStatus | null // students only
  week_status?: WeekStatus // students only
}
export interface TopicState { id: string; status: TopicStatus; opened_at: string | null; closed_at: string | null; changed: boolean }
export interface NewQuestion { body: string; difficulty: Difficulty; choices: string[]; correct_index: number }
export interface NewTopic { week: number; title: string; questions: NewQuestion[] }
// What a student receives: note there is no is_correct field (D-036).
export interface QuizChoice { id: string; position: number; body: string }
export interface QuizQuestion { id: string; position: number; body: string; difficulty: Difficulty; choices: QuizChoice[] }
export interface Quiz {
  topic: { id: string; week: number; title: string }
  status: AttemptStatus
  questions: QuizQuestion[]
  answered_question_ids: string[]
}
export interface Score { correct: number; graded: number }
// Only available after the quiz is closed (D-038): now is_correct IS included.
export interface ReviewChoice extends QuizChoice { is_correct: boolean }
export interface ReviewQuestion extends Omit<QuizQuestion, 'choices'> {
  choices: ReviewChoice[]
  picked_choice_id: string | null
  answer_status: 'correct' | 'wrong' | 'revoked' | 'excluded' | null
}
export interface Review {
  topic: { id: string; week: number; title: string }
  attempt_status: AttemptStatus | null
  score: Score
  questions: ReviewQuestion[]
}

export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

// Every call attaches the current Supabase access token; Express verifies it.
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  })
  const body = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(res.status, body.error ?? `HTTP ${res.status}`)
  return body as T
}

export const api = {
  me: () => request<Me>('/me'),
  listCourses: () => request<Course[]>('/courses'),
  createCourse: (name: string, code: string) =>
    request<Course>('/courses', { method: 'POST', body: JSON.stringify({ name, code }) }),
  joinCourse: (join_code: string) =>
    request<JoinResult>('/courses/join', { method: 'POST', body: JSON.stringify({ join_code }) }),

  listTopics: (courseId: string) => request<Topic[]>(`/courses/${courseId}/topics`),
  createTopic: (courseId: string, topic: NewTopic) =>
    request<Topic>(`/courses/${courseId}/topics`, { method: 'POST', body: JSON.stringify(topic) }),
  getQuiz: (topicId: string) => request<Quiz>(`/topics/${topicId}/quiz`),
  lockIn: (topicId: string, question_id: string, choice_id: string) =>
    request<{ locked: true }>(`/topics/${topicId}/answers`, { method: 'POST', body: JSON.stringify({ question_id, choice_id }) }),
  submit: (topicId: string) => request<{ submitted: true }>(`/topics/${topicId}/submit`, { method: 'POST' }),
  getReview: (topicId: string) => request<Review>(`/topics/${topicId}/review`),

  openTopic: (topicId: string) => request<TopicState>(`/topics/${topicId}/open`, { method: 'POST' }),
  closeTopic: (topicId: string) => request<TopicState>(`/topics/${topicId}/close`, { method: 'POST' }),
}
