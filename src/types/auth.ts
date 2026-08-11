export type User = { id_usuario: number; nombre: string; email: string; rol: string }

export type LoginResponse = {
  user: User
  access_token: string
  token_type: 'bearer'
  expires_in: number
}

export type AuthSession = { user: User; accessToken: string; expiresAt: number }
