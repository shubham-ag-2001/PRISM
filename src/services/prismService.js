/**
 * prismService.js — PRISM Score Service
 *
 * Handles score fetching and score history.
 * Mock-first; replace delay + mock logic with real api.post() calls.
 *
 * @module services/prismService
 */

import { delay } from './api';
import { PRISM_DIMENSIONS } from '../constants/prismDimensions';
import { storage } from '../utils/storage';

/** Storage keys */
const SCORE_KEY = 'prism_score_result';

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
 * @property {number} score       - 300–850
 * @property {number} weight
 * @property {string} color
 * @property {string} description
 */

/**
 * @typedef {Object} PrismScoreResult
 * @property {number}           compositeScore  - Final PRISM score (300–850)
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
  let total = 0;
  let weightSum = 0;
  scores.forEach(({ score, weight }) => {
    total     += score * weight;
    weightSum += weight;
  });
  return Math.round(total / weightSum);
}

/**
 * Generates deterministic mock dimension scores based on PAN input,
 * so the same PAN always returns the same score in the demo.
 * @param {string} pan
 * @returns {DimensionScore[]}
 */
function generateMockDimensions(pan) {
  // Simple deterministic seed from PAN characters
  const seed = pan.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);

  return PRISM_DIMENSIONS.map((dim, i) => {
    // Pseudo-random score between 520–820 seeded by PAN + dimension index
    const range = 300;
    const base  = 520;
    const hash  = (seed * (i + 3)) % range;
    const score = Math.min(850, base + hash);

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

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Fetch the PRISM score for the given KYC inputs.
 *
 * @param {ScoreFetchPayload} payload
 * @returns {Promise<PrismScoreResult>}
 */
export async function fetchPrismScore(payload) {
  // ── MOCK ──────────────────────────────────────────────────
  await delay(2400); // simulate bureau fetching

  const dimensions    = generateMockDimensions(payload.pan);
  const compositeScore = weightedAverage(
    dimensions.map((d) => ({ score: d.score, weight: d.weight })),
  );

  const fetchedAt     = new Date().toISOString();
  const nextRefreshAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

  const result = {
    compositeScore,
    dimensions,
    fetchedAt,
    nextRefreshAt,
    meta: {
      pan:           payload.pan,
      aadhaarLast4:  payload.aadhaar.slice(-4),
      phone:         payload.phone,
    },
  };

  // Cache result so recommendations page can access it
  storage.set(SCORE_KEY, result);

  return result;
  // ── REAL API ───────────────────────────────────────────────
  // const result = await api.post('/prism/fetch-score', payload);
  // storage.set(SCORE_KEY, result);
  // return result;
}

/**
 * Return the last cached PRISM score result, if any.
 * @returns {PrismScoreResult|null}
 */
export function getCachedScore() {
  return storage.get(SCORE_KEY);
}

/**
 * Clear the cached score (e.g. on logout).
 */
export function clearCachedScore() {
  storage.remove(SCORE_KEY);
}
