import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function PublicOnlyRoute() {
  const { isAuthenticated, isLoading, user } = useAuth()

  if (isLoading) {
    return <div className="route-state">Checking your session...</div>
  }

  if (isAuthenticated) {
    if ( user?.role === 'admin' ) {
      return <Navigate to="/admin" replace />
    }
    
    return <Navigate to="/user" replace />
  }

  return <Outlet />
}
