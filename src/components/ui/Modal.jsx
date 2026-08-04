import { useEffect, useRef, useId } from 'react'
import { createPortal } from 'react-dom'
import styles from './Modal.module.css'

const FOCUSABLE_SELECTORS =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Portal-based modal dialog.
 *
 * Renders into `#modal-root` via createPortal, escaping layout constraints
 * (overflow: hidden, z-index stacking contexts, etc.) while preserving the
 * React tree — state and context from the parent component are maintained.
 *
 * @param {object} props
 * @param {boolean} props.isOpen - Controls visibility
 * @param {() => void} props.onClose - Called on Escape / backdrop click
 * @param {string} props.title - Modal heading
 * @import {ReactNode} props.children - Modal body content
 * @param {'sm'|'md'|'lg'} [props.size='md'] - Max-width variant
 * @param {boolean} [props.closeOnBackdrop=true] - Backdrop click closes
 * @param {boolean} [props.closeOnEscape=true] - Escape key closes
 * @param {React.RefObject} [props.initialFocus] - Element to focus on open
 */
export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  closeOnBackdrop = true,
  closeOnEscape = true,
  initialFocus,
}) => {
  const dialogRef = useRef(null)
  const previousFocusRef = useRef(null)
  const titleId = useId()

  // Escape key handler
  useEffect(() => {
    if (!isOpen || !closeOnEscape) return
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, closeOnEscape, onClose])

  // Body scroll lock
  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [isOpen])

  // Focus management
  useEffect(() => {
    if (!isOpen) return

    // Store the element that triggered the modal
    previousFocusRef.current = document.activeElement

    // Focus the initial target or the dialog itself
    const target = initialFocus?.current || dialogRef.current
    if (target) {
      target.focus()
    }

    return () => {
      // Restore focus to the triggering element
      if (previousFocusRef.current && previousFocusRef.current.focus) {
        previousFocusRef.current.focus()
      }
    }
  }, [isOpen, initialFocus])

  // Focus trap — keep Tab inside the dialog
  useEffect(() => {
    if (!isOpen) return
    const handleTab = (e) => {
      if (e.key !== 'Tab') return
      const dialog = dialogRef.current
      if (!dialog) return

      const focusable = dialog.querySelectorAll(FOCUSABLE_SELECTORS)
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', handleTab)
    return () => document.removeEventListener('keydown', handleTab)
  }, [isOpen])

  if (!isOpen) return null

  const handleBackdropClick = (e) => {
    if (closeOnBackdrop && e.target === e.currentTarget) {
      onClose()
    }
  }

  const sizeClass = {
    sm: styles.dialogSm,
    md: styles.dialogMd,
    lg: styles.dialogLg,
  }[size]

  const content = (
    <div
      className={styles.backdrop}
      onClick={handleBackdropClick}
      data-testid="modal-backdrop"
    >
      <div
        ref={dialogRef}
        className={`${styles.dialog} ${sizeClass}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  )

  const root = document.getElementById('modal-root')
  if (!root) return null

  return createPortal(content, root)
}

export default Modal
