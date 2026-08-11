import { request } from '@/services/http'
import type { LoginResponse } from '@/types/auth'

export async function login(email: string, password: string): Promise<LoginResponse> {
  return request<LoginResponse>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
}

export async function logout(): Promise<void> {
  await request('/auth/logout', { method: 'POST' })
}
