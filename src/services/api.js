/**
 * api.js — Base HTTP client
 *
 * All API calls funnel through this module.
 * Swap API_BASE_URL and remove mock delays when the real API is ready.
 *
 * @module services/api
 */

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
  const token = localStorage.getItem('prism_token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    let message = `HTTP ${response.status}`;
    try {
      const body = await response.json();
      message = body?.message ?? message;
    } catch {
      // Non-JSON error body — use default message
    }
    const err = new Error(message);
    err.status = response.status;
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
