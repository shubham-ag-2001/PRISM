/**
 * api.js — Base HTTP client
 *
 * All API calls funnel through this module.
 * Swap API_BASE_URL and remove mock delays when the real API is ready.
 *
 * @module services/api
 */

import { storage } from '../utils/storage';

/** Base URL — read from Vite env, falls back to empty string (same origin). */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

/** Simulated network latency for mock responses (ms). Set to 0 in production. */
const MOCK_DELAY_MS = 1200;

/**
 * Artificial delay for mock API simulation.
 * @param {number} [ms]
 */
export const delay = (ms = MOCK_DELAY_MS) =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Thin fetch wrapper with JSON handling and error normalisation.
 *
 * @param {string} endpoint - Path relative to API_BASE_URL (e.g. '/auth/login')
 * @param {RequestInit} [options]
 * @returns {Promise<any>}
 */
export async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...options.headers,
  };

  // Attach auth token if present
  const token = storage.get('token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  let response = await fetch(url, { ...options, headers });

  // Handle Token Refresh for Lender
  if (response.status === 401 && !options._retry) {
    const refreshToken = storage.get('refresh_token');
    if (refreshToken) {
      try {
        const refreshResponse = await fetch(`${API_BASE_URL}/auth/token/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ refreshToken })
        });
        
        if (refreshResponse.ok) {
          const { data } = await refreshResponse.json();
          const { accessToken, refreshToken: newRefreshToken, role, userId, phone, ...rest } = data;
          
          storage.set('token', accessToken);
          storage.set('refresh_token', newRefreshToken);
          storage.set('user', { id: userId, phone, role, ...rest });

          // Retry original request
          const retryHeaders = { ...headers, 'Authorization': `Bearer ${accessToken}` };
          response = await fetch(url, { ...options, headers: retryHeaders, _retry: true });
        }
      } catch (err) {
        // Refresh failed, continue to throw 401
      }
    }
  }

  if (!response.ok) {
    let message = `HTTP ${response.status}`;
    let errorCode = null;
    try {
      const body = await response.json();
      // PRISM API error shape: { error: { code: '...', message: '...' } }
      // or flat: { message: '...' }
      message = body?.error?.message ?? body?.message ?? message;
      errorCode = body?.error?.code ?? body?.code ?? null;
      if (errorCode && !message.includes(errorCode)) {
        message = errorCode === message ? message : `${errorCode}: ${message}`;
      }
    } catch {
      // Non-JSON error body — use default message
    }
    const err = new Error(message);
    err.status = response.status;
    err.code = errorCode;
    throw err;
  }


  return response.json();
}

/** Convenience helpers */
export const api = {
  get:    (endpoint, opts = {}) => request(endpoint, { method: 'GET', ...opts }),
  post:   (endpoint, body, opts = {}) =>
    request(endpoint, { method: 'POST', body: JSON.stringify(body), ...opts }),
  put:    (endpoint, body, opts = {}) =>
    request(endpoint, { method: 'PUT', body: JSON.stringify(body), ...opts }),
  delete: (endpoint, opts = {}) =>
    request(endpoint, { method: 'DELETE', ...opts }),
};
