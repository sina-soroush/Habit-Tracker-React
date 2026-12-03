import { useEffect } from 'react'
import './Toast.css'

const DURATION = 5000

/**
 * Snackbar with an optional action. The element stays mounted so it can
 * animate out, and so the live region already exists when a message arrives.
 * toast: { open, key, message, actionLabel?, onAction? }
 */
function Toast({ toast, onClose }) {
  const { open, key } = toast

  useEffect(() => {
    if (!open) return
    const timer = setTimeout(onClose, DURATION)
    return () => clearTimeout(timer)
  }, [open, key, onClose])

  const handleAction = () => {
    toast.onAction?.()
    onClose()
  }

  return (
    <div className="toast-region" role="status" aria-live="polite">
      <div className={`toast ${open ? 'toast--open' : ''}`} aria-hidden={!open} inert={!open}>
        <span className="toast__message">{toast.message}</span>
        {toast.actionLabel && (
          <button type="button" className="toast__action" onClick={handleAction}>
            {toast.actionLabel}
          </button>
        )}
      </div>
    </div>
  )
}

export default Toast
