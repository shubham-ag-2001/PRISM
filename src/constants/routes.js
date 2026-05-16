/**
 * Application route constants.
 * Centralised here so route changes propagate everywhere automatically.
 */
export const ROUTES = Object.freeze({
  HOME:             '/',
  AUTH:             '/auth',
  LOGIN:            '/auth?mode=login',
  REGISTER:         '/auth?mode=register',
  DASHBOARD:        '/dashboard',
  RECOMMENDATIONS:  '/recommendations',
  LENDER_DASHBOARD: '/lender',
});

