/**
 * Maps a credit score (300–900) to a color and label.
 * @param {number} score
 * @returns {{ color: string, label: string, gradient: string }}
 */
export function getScoreCategory(score) {
  if (score >= 800) {
    return {
      color: '#00d68f',
      label: 'Exceptional',
      gradient: 'linear-gradient(135deg, #00d68f, #00f5a9)',
    };
  }
  if (score >= 740) {
    return {
      color: '#00b4d8',
      label: 'Very Good',
      gradient: 'linear-gradient(135deg, #00b4d8, #0096c7)',
    };
  }
  if (score >= 670) {
    return {
      color: '#7c3aed',
      label: 'Good',
      gradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
    };
  }
  if (score >= 580) {
    return {
      color: '#f59e0b',
      label: 'Fair',
      gradient: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
    };
  }
  return {
    color: '#ef4444',
    label: 'Poor',
    gradient: 'linear-gradient(135deg, #ef4444, #f87171)',
  };
}

/**
 * Converts a credit score (300–900) to a gauge angle.
 * Maps 300–900 to 0–180 degrees.
 * @param {number} score
 * @returns {number} degrees
 */
export function scoreToAngle(score) {
  const min = 300;
  const max = 900;
  return ((score - min) / (max - min)) * 180;
}
