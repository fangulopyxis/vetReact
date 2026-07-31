import { createContext, useContext } from 'react'

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  login: () => {},
  logout: () => {},
}

export const AuthContext = createContext(initialState)

export const useAuth = () => useContext(AuthContext)
