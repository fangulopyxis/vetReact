import { createContext, useContext } from 'react'

const STORAGE_KEY = 'vetlab-theme'

export const resolveStoredTheme = () => {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return stored === 'dark' || stored === 'light' ? stored : 'light'
}

const initialState = {
  theme: resolveStoredTheme(),
  toggleTheme: () => {},
  setTheme: () => {},
}

export const ThemeContext = createContext(initialState)

export const useTheme = () => useContext(ThemeContext)

export { STORAGE_KEY }
