/**
 * PRISM Score range definitions (300–850, same scale as CIBIL).
 * Each tier defines its visual treatment and label.
 */
export const SCORE_RANGES = Object.freeze([
  {
    id:       'exceptional',
    label:    'Exceptional',
    min:      750,
    max:      850,
    color:    '#00d68f',
    gradient: 'linear-gradient(135deg, #00d68f, #00f5a9)',
    cssVar:   '--score-exceptional',
    advice:   'You are in the top tier. Banks will offer you their best rates.',
  },
  {
    id:       'very-good',
    label:    'Very Good',
    min:      700,
    max:      749,
    color:    '#00b4d8',
    gradient: 'linear-gradient(135deg, #00b4d8, #0096c7)',
    cssVar:   '--score-very-good',
    advice:   'You have access to most loan products at competitive rates.',
  },
  {
    id:       'good',
    label:    'Good',
    min:      650,
    max:      699,
    color:    '#7c3aed',
    gradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
    cssVar:   '--score-good',
    advice:   'You qualify for most mainstream financial products.',
  },
  {
    id:       'fair',
    label:    'Fair',
    min:      580,
    max:      649,
    color:    '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
    cssVar:   '--score-fair',
    advice:   'Some lenders will work with you. Focus on improving key dimensions.',
  },
  {
    id:       'poor',
    label:    'Needs Work',
    min:      300,
    max:      579,
    color:    '#ef4444',
    gradient: 'linear-gradient(135deg, #ef4444, #f87171)',
    cssVar:   '--score-poor',
    advice:   'Build your financial profile over the next 3–6 months.',
  },
]);

/**
 * Returns the score range object for a given numeric score.
 * @param {number} score
 * @returns {typeof SCORE_RANGES[number]}
 */
export function getScoreRange(score) {
  return (
    SCORE_RANGES.find((r) => score >= r.min && score <= r.max) ??
    SCORE_RANGES[SCORE_RANGES.length - 1]
  );
}

/**
 * Maps score (300–850) to a 0–180° gauge angle.
 * @param {number} score
 * @returns {number}
 */
export function scoreToAngle(score) {
  const clamped = Math.max(300, Math.min(850, score));
  return ((clamped - 300) / 550) * 180;
}
