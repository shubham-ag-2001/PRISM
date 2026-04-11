import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants/routes';

/**
 * ProtectedRoute — Redirects unauthenticated users to /auth.
 * Preserves the intended destination in location state so AuthPage
 * can redirect back after login.
 *
 * @param {{ children: React.ReactNode }} props
 */
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // Don't redirect during initial session restoration
  if (loading) return null;

  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTES.AUTH}
        state={{ from: location }}
        replace
      />
    );
  }

  return children;
}
