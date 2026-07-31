import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../providers'

export const RequireAuth = () => {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <div className="loading-fallback">Loading...</div>
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />
  }

  return <Outlet />
}

export const PublicOnly = () => {
  const { isAuthenticated } = useAuth()
  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }
  return <Outlet />
}

export default RequireAuth
