import { createContext, useContext } from 'react'

export const ToastContext = createContext(null)

/**
 * Hook to access the toast notification function.
 *
 * @returns {{
 *   success: (msg: string, opts?: object) => string,
 *   error: (msg: string, opts?: object) => string,
 *   info: (msg: string, opts?: object) => string,
 *   warning: (msg: string, opts?: object) => string,
 *   dismiss: (id: string) => void
 * }}
 */
export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}
