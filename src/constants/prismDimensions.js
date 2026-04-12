/**
 * PRISM Score Dimensions
 * The 7 proprietary vectors used to compute a gig worker's PRISM score.
 * Each dimension is scored 300–900 and contributes a weighted share
 * to the composite score.
 */
export const PRISM_DIMENSIONS = Object.freeze([
  {
    id:          'income',
    key:         'income',
    label:       'Income',
    fullLabel:   'Income Regularity',
    weight:      0.22,  // 22% of composite
    icon:        'income',
    color:       '#00d68f',
    description: 'Measures earning consistency, monthly income volume, and source diversity across gig platforms.',
    factors: [
      'Average monthly earnings',
      'Income regularity (no long gaps)',
      'Number of earning platforms',
      'Income growth trend',
    ],
  },
  {
    id:          'activity',
    key:         'activity',
    label:       'Activity',
    fullLabel:   'Platform Activity',
    weight:      0.18,
    icon:        'activity',
    color:       '#00b4d8',
    description: 'Captures job completion rates, platform engagement, and the volume of verified gig transactions.',
    factors: [
      'Job completion rate',
      'Active days per month',
      'Verified gig transactions',
      'Multi-platform presence',
    ],
  },
  {
    id:          'spending',
    key:         'spending',
    label:       'Spending',
    fullLabel:   'Spending Discipline',
    weight:      0.16,
    icon:        'spending',
    color:       '#7c3aed',
    description: 'Analyses expense-to-income ratio, discretionary vs. essential spending, and savings behaviour.',
    factors: [
      'Expense-to-income ratio',
      'Consistent savings pattern',
      'Emergency fund presence',
      'Avoidance of impulsive spending',
    ],
  },
  {
    id:          'social',
    key:         'social',
    label:       'Social',
    fullLabel:   'Social Credibility',
    weight:      0.12,
    icon:        'social',
    color:       '#f59e0b',
    description: 'Evaluates peer ratings, employer feedback, and professional network credibility on gig platforms.',
    factors: [
      'Average customer rating',
      'Number of client reviews',
      'Repeat client rate',
      'Platform reputation score',
    ],
  },
  {
    id:          'risk',
    key:         'risk',
    label:       'Risk',
    fullLabel:   'Risk Profile',
    weight:      0.16,
    icon:        'risk',
    color:       '#ef4444',
    description: 'Assesses financial incidents, payment delays, and overall risk indicators in financial behaviour.',
    factors: [
      'Absence of payment defaults',
      'No fraudulent activity flags',
      'Stable earning sources',
      'Low exposure to high-risk products',
    ],
  },
  {
    id:          'identity',
    key:         'identity',
    label:       'Identity',
    fullLabel:   'Identity Strength',
    weight:      0.08,
    icon:        'identity',
    color:       '#a855f7',
    description: 'Verifies KYC completeness, Aadhaar/PAN linkage, address stability, and document authenticity.',
    factors: [
      'Aadhaar + PAN linkage',
      'Address verification',
      'KYC completeness score',
      'Cross-bureau identity match',
    ],
  },
  {
    id:          'temporal',
    key:         'temporal',
    label:       'Temporal',
    fullLabel:   'Temporal Consistency',
    weight:      0.08,
    icon:        'temporal',
    color:       '#06b6d4',
    description: 'Tracks how consistent financial behaviour has been over the past 6–24 months.',
    factors: [
      'Score stability over 12 months',
      'Behavioural trend direction',
      'Seasonality adjustment',
      'Long-term gig tenure',
    ],
  },
]);

/**
 * Total weight must equal 1.0. Validated at build time during tests.
 */
export const DIMENSIONS_TOTAL_WEIGHT = PRISM_DIMENSIONS.reduce(
  (sum, d) => sum + d.weight,
  0,
);
