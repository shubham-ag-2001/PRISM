/**
 * authService.js — Authentication service
 *
 * All functions are mock-first.  When real endpoints are available:
 *   1. Remove the `delay()` call and mock logic.
 *   2. Uncomment or replace with `api.post(...)`.
 *
 * @module services/authService
 */

import { delay, api } from './api';
import { storage } from '../utils/storage';
import { DEMO_CREDENTIALS, DEMO_USER, DEMO_SCORE_RESULT } from '../constants/demoData';

/** Storage keys */
const TOKEN_KEY = 'token';
const USER_KEY  = 'user';
const SCORE_KEY = 'score_result';

// ---------------------------------------------------------------------------
// Types (JSDoc)
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} RegisterPayload
 * @property {string} email
 * @property {string} phone
 * @property {string} fullName
 * @property {string} password
 */

/**
 * @typedef {Object} LoginPayload
 * @property {string} email
 * @property {string} password
 */

/**
 * @typedef {Object} AuthResponse
 * @property {string}  token
 * @property {Object}  user
 * @property {string}  user.id
 * @property {string}  user.email
 * @property {string}  user.phone
 * @property {string}  user.fullName
 * @property {boolean} user.kycDone
 * @property {boolean} user.isDemo
 */

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function generateMockToken(email) {
  return btoa(`prism:${email}:${Date.now()}`);
}

function generateMockUser(payload) {
  return {
    id:        `usr_${Math.random().toString(36).slice(2, 10)}`,
    email:     payload.email,
    phone:     payload.phone ?? '',
    fullName:  payload.fullName ?? payload.email.split('@')[0],
    kycDone:   false,
    isDemo:    false,
    createdAt: new Date().toISOString(),
  };
}

/** Returns true if the login payload matches demo credentials. */
function isDemoLogin(payload) {
  return (
    payload.email.trim().toLowerCase() === DEMO_CREDENTIALS.email &&
    payload.password === DEMO_CREDENTIALS.password
  );
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Register a new user.
 * @param {RegisterPayload} payload
 * @returns {Promise<AuthResponse>}
 */
export async function register(payload) {
  // ── MOCK ──────────────────────────────────────────────────
  await delay();

  // Block registering with demo email
  if (payload.email.trim().toLowerCase() === DEMO_CREDENTIALS.email) {
    const err = new Error('This email is reserved for the PRISM demo account. Please use a different email.');
    err.status = 409;
    throw err;
  }

  const existing = storage.get(USER_KEY);
  if (existing?.email === payload.email && !existing?.isDemo) {
    const err = new Error('An account with this email already exists.');
    err.status = 409;
    throw err;
  }

  const user  = generateMockUser(payload);
  const token = generateMockToken(payload.email);

  storage.set(TOKEN_KEY, token);
  storage.set(USER_KEY, user);

  return { token, user };
  // ── REAL API (uncomment when backend is ready) ─────────────
  // return api.post('/auth/register', payload);
}

/**
 * Login with email + password.
 *
 * Special case: demo@prism.com / Prism@123 bypasses password check,
 * logs in as the PRISM demo user, and pre-seeds their score result.
 *
 * @param {LoginPayload} payload
 * @returns {Promise<AuthResponse>}
 */
export async function login(payload) {
  // ── DEMO USER fast-path ────────────────────────────────────
  if (isDemoLogin(payload)) {
    // Shorter delay for demo — feels snappy
    await delay(600);

    const token = generateMockToken(DEMO_CREDENTIALS.email);

    storage.set(TOKEN_KEY, token);
    storage.set(USER_KEY,  DEMO_USER);

    // Pre-seed the PRISM score so the dashboard shows it immediately
    storage.set(SCORE_KEY, DEMO_SCORE_RESULT);

    return { token, user: DEMO_USER };
  }

  // ── STANDARD MOCK ──────────────────────────────────────────
  await delay();

  const storedUser = storage.get(USER_KEY);

  // Accept the stored user (if they registered before) or auto-create
  if (storedUser && storedUser.email !== payload.email) {
    const err = new Error('Incorrect email or password.');
    err.status = 401;
    throw err;
  }

  const user  = storedUser ?? generateMockUser(payload);
  const token = generateMockToken(payload.email);

  storage.set(TOKEN_KEY, token);
  storage.set(USER_KEY,  user);

  return { token, user };
  // ── REAL API ───────────────────────────────────────────────
  // return api.post('/auth/login', payload);
}

/**
 * Log the current user out.
 * @returns {void}
 */
export function logout() {
  storage.remove(TOKEN_KEY);
  storage.remove(USER_KEY);
  storage.remove(SCORE_KEY);
  storage.remove('refresh_token');
}


/**
 * Return the currently authenticated user from local storage.
 * Returns null if not authenticated.
 * @returns {{ user: Object|null, token: string|null }}
 */
export function getCurrentSession() {
  return {
    token: storage.get(TOKEN_KEY),
    user:  storage.get(USER_KEY),
  };
}

/**
 * Send OTP for Lender Login
 * @param {string} phone
 * @returns {Promise<any>}
 */
export async function sendLenderOtp(phone) {
  const response = await api.post('/auth/otp/send', { phone });
  return response.data;
}

/**
 * Verify OTP for Lender Login
 * @param {string} phone
 * @param {string} otp
 * @returns {Promise<AuthResponse>}
 */
export async function verifyLenderOtp(phone, otp) {
  const response = await api.post('/auth/otp/verify', { phone, otp });
  const { accessToken, refreshToken, role, userId, ...rest } = response.data;
  
  const token = accessToken;
  const user = {
    id: userId,
    phone,
    role,
    ...rest
  };
  
  storage.set(TOKEN_KEY, token);
  storage.set('refresh_token', refreshToken);
  storage.set(USER_KEY, user);
  
  return { token, user };
}

/**
 * Refresh Lender Token
 * @param {string} refreshToken
 * @returns {Promise<AuthResponse>}
 */
export async function refreshLenderToken(refreshToken) {
  const response = await api.post('/auth/token/refresh', { refreshToken });
  const { accessToken, refreshToken: newRefreshToken, role, userId, phone, ...rest } = response.data;
  const token = accessToken;
  const user = {
    id: userId,
    phone,
    role,
    ...rest
  };
  
  storage.set(TOKEN_KEY, token);
  storage.set('refresh_token', newRefreshToken);
  storage.set(USER_KEY, user);
  
  return { token, user };
}
