import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function ProtectedRoute({ children }) {
  const { user, loadingUser } = useAuth()

  if (loadingUser) {
    return (
      <div className="rounded-2xl border border-indigo-100 bg-white p-8 text-center shadow-sm">
        Loading your account...
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
