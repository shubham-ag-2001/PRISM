import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ROUTES } from './constants/routes';
import ProtectedRoute from './components/ui/ProtectedRoute';
import Navbar from './components/layout/Navbar';
import LandingPage from './pages/LandingPage/LandingPage';
import AuthPage from './pages/AuthPage/AuthPage';
import DashboardPage from './pages/DashboardPage/DashboardPage';
import RecommendationsPage from './pages/RecommendationsPage/RecommendationsPage';
import LenderDashboardPage from './pages/LenderDashboardPage/LenderDashboardPage';

/**
 * App — Root component.
 *
 * Routing structure:
 *   /               → LandingPage   (public)
 *   /auth           → AuthPage      (public, redirects if authenticated)
 *   /dashboard      → DashboardPage (protected)
 *   /recommendations → RecommendationsPage (protected)
 *   *               → redirect to /
 */
export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

function AppRoutes() {
  return (
    <>
      <Navbar />

      <main id="main-content">
        <Routes>
          {/* Public */}
          <Route path={ROUTES.HOME}  element={<LandingPage />} />
          <Route path={ROUTES.AUTH}  element={<AuthPage />} />

          {/* Protected */}
          <Route
            path={ROUTES.DASHBOARD}
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.RECOMMENDATIONS}
            element={
              <ProtectedRoute>
                <RecommendationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.LENDER_DASHBOARD}
            element={
              <ProtectedRoute>
                <LenderDashboardPage />
              </ProtectedRoute>
            }
          />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
        </Routes>
      </main>
    </>
  );
}
