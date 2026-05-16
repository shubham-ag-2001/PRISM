import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  login as svcLogin,
  register as svcRegister,
  logout as svcLogout,
  getCurrentSession,
  sendLenderOtp as svcSendLenderOtp,
  verifyLenderOtp as svcVerifyLenderOtp,
} from '../services/authService';
import { clearCachedScore } from '../services/prismService';

// ---------------------------------------------------------------------------
// Context definition
// ---------------------------------------------------------------------------

/** @type {React.Context} */
const AuthContext = createContext(null);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

/**
 * AuthProvider — wraps the application and exposes auth state + actions.
 * Children never import from authService directly; they use useAuth().
 *
 * @param {{ children: React.ReactNode }} props
 */
export function AuthProvider({ children }) {
  const [user,    setUser   ] = useState(null);
  const [token,   setToken  ] = useState(null);
  const [loading, setLoading] = useState(true); // initial session check

  // Restore session on mount
  useEffect(() => {
    const { user: savedUser, token: savedToken } = getCurrentSession();
    if (savedUser && savedToken) {
      setUser(savedUser);
      setToken(savedToken);
    }
    setLoading(false);
  }, []);

  /** @type {(payload: import('../services/authService').LoginPayload) => Promise<void>} */
  const login = useCallback(async (payload) => {
    const { user: u, token: t } = await svcLogin(payload);
    setUser(u);
    setToken(t);
  }, []);

  /** @type {(payload: import('../services/authService').RegisterPayload) => Promise<void>} */
  const register = useCallback(async (payload) => {
    const { user: u, token: t } = await svcRegister(payload);
    setUser(u);
    setToken(t);
  }, []);

  const logout = useCallback(() => {
    svcLogout();
    clearCachedScore();
    setUser(null);
    setToken(null);
  }, []);

  const sendLenderOtp = useCallback(async (phone) => {
    return await svcSendLenderOtp(phone);
  }, []);

  const verifyLenderOtp = useCallback(async (phone, otp) => {
    const { user: u, token: t } = await svcVerifyLenderOtp(phone, otp);
    setUser(u);
    setToken(t);
  }, []);

  const value = {
    user,
    token,
    isAuthenticated: !!user && !!token,
    loading,
    login,
    register,
    logout,
    sendLenderOtp,
    verifyLenderOtp,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

/**
 * useAuth — consume auth context.
 * Must be used inside <AuthProvider>.
 *
 * @returns {{
 *   user: Object|null,
 *   token: string|null,
 *   isAuthenticated: boolean,
 *   loading: boolean,
 *   login: Function,
 *   register: Function,
 *   logout: Function,
 *   sendLenderOtp: Function,
 *   verifyLenderOtp: Function
 * }}
 */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within <AuthProvider>');
  }
  return ctx;
}
