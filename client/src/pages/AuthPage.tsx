import { useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'
import { button, card, input } from '../ui'

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setMessage(null)
    const { data, error } =
      mode === 'login'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
            email,
            password,
            // Confirmation link returns to whichever site the student registered on (local or deployed).
            // Supabase only honours it if this origin is in Auth → URL Configuration → Redirect URLs.
            options: { emailRedirectTo: window.location.origin },
          })
    setBusy(false)
    if (error) return setMessage(error.message)
    // If email confirmation is on, signUp returns no session until the link is clicked.
    if (mode === 'register' && !data.session) setMessage('Check your email to confirm, then log in.')
  }

  return (
    <div className="mx-auto mt-24 max-w-sm">
      <form onSubmit={onSubmit} className={`${card} space-y-4`}>
        <h1 className="text-2xl font-bold">{mode === 'login' ? 'Log in' : 'Create account'}</h1>
        <input className={input} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className={input} type="password" placeholder="Password (6+ chars)" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className={`${button} w-full`} disabled={busy}>{busy ? '…' : mode === 'login' ? 'Log in' : 'Register'}</button>
        {message && <p className="text-sm text-slate-600">{message}</p>}
        <button type="button" className="text-sm text-indigo-600 hover:underline" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'No account? Register' : 'Have an account? Log in'}
        </button>
      </form>
    </div>
  )
}
