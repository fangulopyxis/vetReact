import { useState, useEffect } from 'react'
import styles from './Toast.module.css'

const ICONS = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
  warning: '⚠',
}

/**
 * Individual toast notification.
 *
 * @param {object} props
 * @param {string} props.id - Unique identifier
 * @param {string} props.message - Toast content
 * @param {'success'|'error'|'info'|'warning'} [props.type='info'] - Visual style
 * @param {number} [props.duration=5000] - Auto-dismiss ms (0 = manual only)
 * @param {(id: string) => void} props.onDismiss - Called when dismissed
 */
export const Toast = ({
  id,
  message,
  type = 'info',
  duration = 5000,
  onDismiss,
}) => {
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    if (duration === 0) return
    const timer = setTimeout(() => {
      setIsExiting(true)
    }, duration)
    return () => clearTimeout(timer)
  }, [duration])

  useEffect(() => {
    if (!isExiting) return
    const timer = setTimeout(() => {
      onDismiss(id)
    }, 150) // Match --transition-fast
    return () => clearTimeout(timer)
  }, [isExiting, id, onDismiss])

  const handleDismiss = () => {
    setIsExiting(true)
  }

  const typeClass = {
    success: styles.toastSuccess,
    error: styles.toastError,
    info: styles.toastInfo,
    warning: styles.toastWarning,
  }[type]

  return (
    <div
      className={`${styles.toast} ${typeClass} ${isExiting ? styles.exiting : ''}`}
      role={type === 'error' ? 'alert' : 'status'}
      aria-live={type === 'error' ? 'assertive' : 'polite'}
    >
      <span className={styles.icon} aria-hidden="true">
        {ICONS[type]}
      </span>
      <span className={styles.message}>{message}</span>
      <button
        type="button"
        className={styles.closeButton}
        onClick={handleDismiss}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  )
}

export default Toast
