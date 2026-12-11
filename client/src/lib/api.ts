import { supabase } from './supabase'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

export type Role = 'student' | 'instructor'
export interface Me { id: string; email?: string; u_role: Role }
export interface Course { id: string; name: string; code: string; join_code?: string }
export interface JoinResult { course: Course; alreadyEnrolled: boolean }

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
}
