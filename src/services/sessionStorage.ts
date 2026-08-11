import type { AuthSession, LoginResponse } from '@/types/auth'

const storageKey = 'lessence-session'
export const sessionExpiredEvent = 'lessence:session-expired'

function clearSession() {
  sessionStorage.removeItem(storageKey)
}

export function getSession(): AuthSession | null {
  try {
    const raw = sessionStorage.getItem(storageKey)
    if (!raw) return null
    const session = JSON.parse(raw) as AuthSession
    if (!session.accessToken || !session.user || session.expiresAt <= Date.now()) {
      clearSession()
      return null
    }
    return session
  } catch {
    clearSession()
    return null
  }
}

export function saveSession(result: LoginResponse): AuthSession {
  const session = { user: result.user, accessToken: result.access_token, expiresAt: Date.now() + result.expires_in * 1000 }
  sessionStorage.setItem(storageKey, JSON.stringify(session))
  return session
}

export function removeSession() {
  clearSession()
}

export function expireSession() {
  clearSession()
  window.dispatchEvent(new Event(sessionExpiredEvent))
}
