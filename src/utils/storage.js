/**
 * storage.js — Type-safe localStorage wrapper
 *
 * Centralises all localStorage access so keys don't collide
 * and JSON parse errors are handled gracefully.
 *
 * @module utils/storage
 */

const PREFIX = 'prism_';

export const storage = {
  /**
   * @template T
   * @param {string} key
   * @param {T} value
   */
  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // Quota exceeded or private browsing — fail silently
    }
  },

  /**
   * @template T
   * @param {string} key
   * @param {T} [fallback]
   * @returns {T|null}
   */
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  /** @param {string} key */
  remove(key) {
    localStorage.removeItem(PREFIX + key);
  },

  /** Clears only keys created by this app (prefixed). */
  clearAll() {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => localStorage.removeItem(k));
  },
};
