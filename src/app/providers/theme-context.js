import { createContext, useContext } from 'react'

const STORAGE_KEY = 'vetlab-theme'

export const resolveStoredTheme = () => {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return stored === 'dark' || stored === 'light' ? stored : 'light'
}

export const ThemeContext = createContext(undefined)

export const useTheme = () => {
  const ctx = useContext(ThemeContext)
  if (ctx === undefined) {
    throw new Error('useTheme must be used within a <ThemeProvider>')
  }
  return ctx
}

export { STORAGE_KEY }
