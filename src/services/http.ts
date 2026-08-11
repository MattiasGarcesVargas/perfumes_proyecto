import { expireSession, getSession } from '@/services/sessionStorage'

const apiBase = import.meta.env.VITE_API_URL ?? '/api'

export type ListResponse<T> = { items: T[] }

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers)
  headers.set('Content-Type', 'application/json')
  const session = getSession()
  if (session) headers.set('Authorization', `Bearer ${session.accessToken}`)
  const response = await fetch(`${apiBase}${path}`, {
    ...init,
    headers,
  })
  if (response.status === 401 && session) expireSession()
  if (!response.ok) {
    const data = await response.json().catch(() => null) as { detail?: string } | null
    throw new Error(data?.detail ?? 'No se pudo completar la solicitud.')
  }
  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}
