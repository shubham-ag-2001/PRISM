/**
 * authService.js — Authentication service
 *
 * All functions are mock-first.  When real endpoints are available:
 *   1. Remove the `delay()` call and mock logic.
 *   2. Uncomment or replace with `api.post(...)`.
 *
 * @module services/authService
 */

import { delay } from './api';
import { storage } from '../utils/storage';

/** Storage keys */
const TOKEN_KEY  = 'prism_token';
const USER_KEY   = 'prism_user';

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
 */

// ---------------------------------------------------------------------------
// Mock helpers
// ---------------------------------------------------------------------------

function generateMockToken(email) {
  return btoa(`prism:${email}:${Date.now()}`);
}

function generateMockUser(payload) {
  return {
    id:       `usr_${Math.random().toString(36).slice(2, 10)}`,
    email:    payload.email,
    phone:    payload.phone ?? '',
    fullName: payload.fullName ?? payload.email.split('@')[0],
    kycDone:  false,
    createdAt: new Date().toISOString(),
  };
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

  // Simulate duplicate email check
  const existing = storage.get(USER_KEY);
  if (existing?.email === payload.email) {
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
 * @param {LoginPayload} payload
 * @returns {Promise<AuthResponse>}
 */
export async function login(payload) {
  // ── MOCK ──────────────────────────────────────────────────
  await delay();

  const storedUser = storage.get(USER_KEY);

  // Accept any stored user or auto-create one for demo
  const user  = storedUser ?? generateMockUser(payload);
  const token = generateMockToken(payload.email);

  storage.set(TOKEN_KEY, token);
  storage.set(USER_KEY, user);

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
