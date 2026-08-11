import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Toast } from '@/modules/feedback/Toast'
import { login } from '@/services/authService'
import type { ToastState } from '@/app/types'
import type { LoginResponse } from '@/types/auth'

export function LoginPage({ toast, onBack, onLogin }: { toast: ToastState; onBack: () => void; onLogin: (result: LoginResponse) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError(''); setLoading(true)
    try { onLogin(await login(email, password)) } catch (reason) { setError(reason instanceof Error ? reason.message : 'No se pudo iniciar sesión.') } finally { setLoading(false) }
  }
  return <main className="login-page"><header className="topbar"><button className="wordmark" onClick={onBack}>L’ESSENCE<span>®</span></button></header><section className="login-panel"><button className="back-link" onClick={onBack}><ArrowLeft size={16} /> Volver a la tienda</button><p className="eyebrow">Member sign in</p><h1>Tu selección<br />te espera.</h1><p>Ingresa con tu correo y contraseña para realizar tu pedido.</p><form onSubmit={(event) => void submit(event)}><label>Correo electrónico<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nombre@correo.com" /></label><label>Contraseña<input type="password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" /></label>{error && <p className="form-error">{error}</p>}<Button type="submit" disabled={loading}>{loading ? 'Verificando...' : 'Acceder a L’Essence'}</Button></form></section><Toast toast={toast} /></main>
}
