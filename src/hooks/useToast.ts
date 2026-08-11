import { useRef, useState } from 'react'
import type { ToastState } from '@/app/types'

export function useToast() {
  const [toast, setToast] = useState<ToastState>({ message: '', visible: false })
  const timeoutRef = useRef<number | undefined>(undefined)
  const showToast = (message: string) => {
    window.clearTimeout(timeoutRef.current)
    setToast({ message, visible: true })
    timeoutRef.current = window.setTimeout(() => setToast((current) => ({ ...current, visible: false })), 3600)
  }
  return { toast, showToast }
}
