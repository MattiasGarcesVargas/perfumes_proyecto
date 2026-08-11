import type { ToastState } from '@/app/types'

export function Toast({ toast }: { toast: ToastState }) {
  return <div className={`toast ${toast.visible ? 'show' : ''}`}>{toast.message}</div>
}
