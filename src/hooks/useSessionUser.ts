import { useEffect, useState } from 'react'
import { logout } from '@/services/authService'
import { getSession, removeSession, saveSession, sessionExpiredEvent } from '@/services/sessionStorage'
import type { AuthSession, LoginResponse } from '@/types/auth'

export function useSessionUser() {
  const [session, setSession] = useState<AuthSession | null>(() => getSession())
  useEffect(() => {
    const expiresIn = session ? Math.max(0, session.expiresAt - Date.now()) : 0
    const timeout = session ? window.setTimeout(() => { removeSession(); setSession(null); window.dispatchEvent(new Event(sessionExpiredEvent)) }, expiresIn) : undefined
    const handleExpired = () => setSession(null)
    window.addEventListener(sessionExpiredEvent, handleExpired)
    return () => { if (timeout) window.clearTimeout(timeout); window.removeEventListener(sessionExpiredEvent, handleExpired) }
  }, [session])
  const startSession = (result: LoginResponse) => setSession(saveSession(result))
  const signOut = async () => {
    try { await logout() } catch { /* The backend logout is stateless; local logout remains valid. */ }
    removeSession()
    setSession(null)
  }
  return { user: session?.user ?? null, startSession, signOut }
}
