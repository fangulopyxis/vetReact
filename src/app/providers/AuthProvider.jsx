import { useState, useCallback } from 'react'
import { AuthContext } from './auth-context'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(false)

  const login = useCallback((credentials) => {
    void credentials
    setLoading(true)
    setUser({ id: 'user-1', name: 'Dr. Admin', role: 'admin' })
    setIsAuthenticated(true)
    setLoading(false)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setIsAuthenticated(false)
  }, [])

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, loading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
