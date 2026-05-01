import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function ProtectedRoute({ requireRole }) {
  const location = useLocation()
  const { isAuthenticated, isLoading, user } = useAuth()

  if (isLoading) {
    return <div className="route-state">Checking your session...</div>
  }

  if (!isAuthenticated) {
    const loginPath = requireRole === 'admin' ? '/admin/login' : '/login'
    return (
      <Navigate
        to={loginPath}
        replace
        state={{ from: location.pathname }}
      />
    )
  }

  if (requireRole && user?.role !== requireRole) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
