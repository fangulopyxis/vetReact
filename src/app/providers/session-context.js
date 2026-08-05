import { createContext, useContext } from 'react'

const initialState = {
  staff: {
    id: 'user-1',
    name: 'Dr. Admin',
    role: 'admin',
    email: 'admin@vetlab.com',
  },
  isAuthenticated: true,
}

export const SessionContext = createContext(initialState)

export const useSession = () => {
  const ctx = useContext(SessionContext)
  if (ctx === initialState) {
    throw new Error('useSession must be used within a <SessionProvider>')
  }
  return ctx
}
