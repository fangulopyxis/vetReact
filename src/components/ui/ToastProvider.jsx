import { useState, useCallback, useEffect, useMemo } from 'react'
import { createPortal } from 'react-dom'
import { Toast } from './Toast'
import { ToastContext } from './ToastContext'

let counter = 0

/**
 * Provides toast notification functionality.
 *
 * Renders toasts into `#toast-root` via createPortal, escaping layout
 * constraints while preserving the React tree.
 *
 * @param {object} props
 * @param {ReactNode} props.children - App content
 * @param {'top-right'|'top-left'|'bottom-right'|'bottom-left'} [props.position='top-right']
 */
export const ToastProvider = ({ children, position = 'top-right' }) => {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, options = {}) => {
    const id = `toast-${++counter}`
    const toast = {
      id,
      message,
      type: options.type || 'info',
      duration: options.duration !== undefined ? options.duration : 5000,
    }
    setToasts((prev) => [...prev, toast])
    return id
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toastApi = useMemo(
    () => ({
      success: (message, options) =>
        addToast(message, { ...options, type: 'success' }),
      error: (message, options) =>
        addToast(message, { ...options, type: 'error' }),
      info: (message, options) =>
        addToast(message, { ...options, type: 'info' }),
      warning: (message, options) =>
        addToast(message, { ...options, type: 'warning' }),
      dismiss: removeToast,
    }),
    [addToast, removeToast],
  )

  // Escape key dismisses the most recent toast
  useEffect(() => {
    if (toasts.length === 0) return
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setToasts((prev) => prev.slice(0, -1))
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [toasts.length])

  const positionStyle = {
    'top-right': { top: 'var(--space-4)', right: 'var(--space-4)' },
    'top-left': { top: 'var(--space-4)', left: 'var(--space-4)' },
    'bottom-right': { bottom: 'var(--space-4)', right: 'var(--space-4)' },
    'bottom-left': { bottom: 'var(--space-4)', left: 'var(--space-4)' },
  }[position]

  const containerStyle = {
    position: 'fixed',
    zIndex: 'var(--z-toast)',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-2)',
    pointerEvents: 'none',
    ...positionStyle,
  }

  const toastList =
    toasts.length > 0 ? (
      <div style={containerStyle} aria-label="Notifications">
        {toasts.map((t) => (
          <div key={t.id} style={{ pointerEvents: 'auto' }}>
            <Toast
              id={t.id}
              message={t.message}
              type={t.type}
              duration={t.duration}
              onDismiss={removeToast}
            />
          </div>
        ))}
      </div>
    ) : null

  const root =
    typeof document !== 'undefined'
      ? document.getElementById('toast-root')
      : null

  return (
    <ToastContext.Provider value={toastApi}>
      {children}
      {root && createPortal(toastList, root)}
    </ToastContext.Provider>
  )
}

export default ToastProvider
