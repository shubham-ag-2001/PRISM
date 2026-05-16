/**
 * prismService.js — PRISM Score Service
 *
 * Handles score fetching and score history.
 * Mock-first; replace delay + mock logic with real api.post() calls.
 *
 * @module services/prismService
 */

import { delay, api } from './api';
import { PRISM_DIMENSIONS } from '../constants/prismDimensions';
import { DEMO_CREDENTIALS, DEMO_SCORE_RESULT } from '../constants/demoData';
import { storage } from '../utils/storage';

/** Storage key — must match the key used in authService for the demo pre-seed */
const SCORE_KEY = 'score_result';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} ScoreFetchPayload
 * @property {string} phone      - User's mobile number
 * @property {string} aadhaar    - 12-digit Aadhaar number
 * @property {string} pan        - 10-char PAN number
 */

/**
 * @typedef {Object} DimensionScore
 * @property {string} id
 * @property {string} label
 * @property {number} score       - 300–900
 * @property {number} weight
 * @property {string} color
 * @property {string} description
 */

/**
 * @typedef {Object} PrismScoreResult
 * @property {number}           compositeScore  - Final PRISM score (300–900)
 * @property {DimensionScore[]} dimensions      - Per-dimension breakdown
 * @property {string}           fetchedAt        - ISO timestamp
 * @property {string}           nextRefreshAt    - ISO timestamp (30 days later)
 * @property {Object}           meta
 * @property {string}           meta.pan
 * @property {string}           meta.aadhaarLast4
 */

// ---------------------------------------------------------------------------
// Mock helpers
// ---------------------------------------------------------------------------

function weightedAverage(scores) {
  let total = 0, weightSum = 0;
  scores.forEach(({ score, weight }) => {
    total     += score * weight;
    weightSum += weight;
  });
  return Math.round(total / weightSum);
}

/**
 * Deterministic mock dimensions based on PAN seed.
 * Same PAN always yields the same score (useful for non-demo testing).
 * @param {string} pan
 * @returns {DimensionScore[]}
 */
function generateMockDimensions(pan) {
  const seed = pan.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);

  return PRISM_DIMENSIONS.map((dim, i) => {
    const range = 300;
    const base  = 520;
    const hash  = (seed * (i + 3)) % range;
    const score = Math.min(900, base + hash);

    return {
      id:          dim.id,
      key:         dim.key,
      label:       dim.label,
      fullLabel:   dim.fullLabel,
      weight:      dim.weight,
      color:       dim.color,
      score,
      description: dim.description,
      factors:     dim.factors,
    };
  });
}

/** Returns true if the payload belongs to the demo account. */
function isDemoFetch(payload) {
  return (
    payload.pan?.toUpperCase() === DEMO_CREDENTIALS.pan.toUpperCase() ||
    payload.phone === DEMO_CREDENTIALS.phone
  );
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Fetch the PRISM score for the given KYC inputs.
 *
 * For the demo user (detected via PAN or phone), returns the fixed
 * DEMO_SCORE_RESULT (score 751) without any randomness.
 *
 * @param {ScoreFetchPayload} payload
 * @returns {Promise<PrismScoreResult>}
 */
export async function fetchPrismScore(payload) {
  // ── DEMO fast-path ─────────────────────────────────────────
  if (isDemoFetch(payload)) {
    await delay(2000); // realistic loading feel

    const result = {
      ...DEMO_SCORE_RESULT,
      // Update the timestamps to "now" so it feels freshly fetched
      fetchedAt:    new Date().toISOString(),
      nextRefreshAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      meta: {
        pan:          payload.pan.toUpperCase(),
        aadhaarLast4: payload.aadhaar.slice(-4),
        phone:        payload.phone,
      },
    };

    storage.set(SCORE_KEY, result);
    return result;
  }

  // ── STANDARD MOCK ──────────────────────────────────────────
  await delay(2400); // simulate bureau fetching

  const dimensions     = generateMockDimensions(payload.pan);
  const compositeScore = weightedAverage(
    dimensions.map((d) => ({ score: d.score, weight: d.weight })),
  );

  const result = {
    compositeScore,
    dimensions,
    fetchedAt:    new Date().toISOString(),
    nextRefreshAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    meta: {
      pan:          payload.pan.toUpperCase(),
      aadhaarLast4: payload.aadhaar.slice(-4),
      phone:        payload.phone,
    },
  };

  storage.set(SCORE_KEY, result);
  return result;
  // ── REAL API ───────────────────────────────────────────────
  // const result = await api.post('/prism/fetch-score', payload);
  // storage.set(SCORE_KEY, result);
  // return result;
}

/**
 * Return the last cached PRISM score result.
 * @returns {PrismScoreResult|null}
 */
export function getCachedScore() {
  return storage.get(SCORE_KEY);
}

/**
 * Clear cached score (e.g. on logout or re-fetch).
 */
export function clearCachedScore() {
  storage.remove(SCORE_KEY);
}

/**
 * Lookup Gig Worker Score for Lenders
 * @param {string} phone
 * @returns {Promise<any>}
 */
export async function lookupGigWorkerScore(phone) {
  const response = await api.get(`/lender/users/${phone}/score`);
  return response.data;
}
