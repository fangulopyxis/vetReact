import { useMemo } from 'react'
import { SessionContext } from './session-context'

const defaultStaff = {
  id: 'user-1',
  name: 'Dr. Admin',
  role: 'admin',
  email: 'admin@vetlab.com',
}

export const SessionProvider = ({ children }) => {
  const value = useMemo(
    () => ({
      staff: defaultStaff,
      isAuthenticated: true,
    }),
    [],
  )

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  )
}

export default SessionProvider
