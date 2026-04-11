/**
 * recommendationService.js — Personalised Recommendations Service
 *
 * Generates actionable recommendations based on the user's PRISM score
 * and per-dimension weaknesses.
 *
 * Mock-first; real API replaces generateRecommendations() body.
 *
 * @module services/recommendationService
 */

import { delay } from './api';
import { SCORE_RANGES, getScoreRange } from '../constants/scoreRanges';

// ---------------------------------------------------------------------------
// Recommendation data catalogue
// ---------------------------------------------------------------------------

const LOAN_PRODUCTS = {
  exceptional: [
    {
      id:       'loan-sbi-personal',
      name:     'SBI Personal Loan',
      type:     'Personal Loan',
      rate:     '9.6% p.a.',
      amount:   '₹25L',
      tenure:   'Up to 6 years',
      badge:    'Best Rate',
      badgeClr: 'emerald',
      logo:     'SBI',
    },
    {
      id:       'loan-hdfc-home',
      name:     'HDFC Home Loan',
      type:     'Home Loan',
      rate:     '8.5% p.a.',
      amount:   '₹2Cr',
      tenure:   'Up to 30 years',
      badge:    'Pre-Approved',
      badgeClr: 'emerald',
      logo:     'HDFC',
    },
    {
      id:       'loan-icici-biz',
      name:     'ICICI Business Loan',
      type:     'Business Loan',
      rate:     '11.2% p.a.',
      amount:   '₹50L',
      tenure:   'Up to 5 years',
      badge:    'Top Pick',
      badgeClr: 'cyan',
      logo:     'ICICI',
    },
  ],
  'very-good': [
    {
      id:       'loan-axis-personal',
      name:     'Axis Personal Loan',
      type:     'Personal Loan',
      rate:     '11.5% p.a.',
      amount:   '₹15L',
      tenure:   'Up to 5 years',
      badge:    'Likely Approved',
      badgeClr: 'cyan',
      logo:     'AXIS',
    },
    {
      id:       'loan-kotak-flexi',
      name:     'Kotak Flexi Loan',
      type:     'Gig Worker Loan',
      rate:     '13.0% p.a.',
      amount:   '₹10L',
      tenure:   'Up to 4 years',
      badge:    'Gig-Friendly',
      badgeClr: 'purple',
      logo:     'KBL',
    },
  ],
  good: [
    {
      id:       'loan-lendingkart',
      name:     'LendingKart MSME',
      type:     'MSME Loan',
      rate:     '15% p.a.',
      amount:   '₹5L',
      tenure:   'Up to 3 years',
      badge:    'Gig-Friendly',
      badgeClr: 'purple',
      logo:     'LKT',
    },
    {
      id:       'loan-incred',
      name:     'InCred Personal',
      type:     'Personal Loan',
      rate:     '16% p.a.',
      amount:   '₹3L',
      tenure:   'Up to 2 years',
      badge:    'Fast Approval',
      badgeClr: 'gold',
      logo:     'INC',
    },
  ],
  fair: [
    {
      id:       'loan-gold',
      name:     'Muthoot Gold Loan',
      type:     'Secured Loan',
      rate:     '12% p.a.',
      amount:   '₹2L',
      tenure:   'Up to 1 year',
      badge:    'Secured',
      badgeClr: 'gold',
      logo:     'MGF',
    },
    {
      id:       'loan-faircent',
      name:     'Faircent P2P Loan',
      type:     'P2P Lending',
      rate:     '18% p.a.',
      amount:   '₹1L',
      tenure:   '6–18 months',
      badge:    'Easy Approval',
      badgeClr: 'gold',
      logo:     'FC',
    },
  ],
  poor: [],
};

const IMPROVEMENT_STEPS = {
  income: [
    'Register on 2+ gig platforms (Swiggy, Urban Company, Dunzo, Porter) to diversify income.',
    'Ensure all payments reach your linked bank account to build a traceable earning history.',
    'Avoid irregular earning gaps of more than 14 consecutive days.',
  ],
  activity: [
    'Complete at least 20 gigs per month consistently.',
    'Link all your active gig platform accounts so activity is counted.',
    'Maintain a 90%+ job acceptance and completion rate.',
  ],
  spending: [
    'Reduce discretionary spending to below 30% of monthly income.',
    'Set up a recurring auto-deposit of ₹500–₹2,000/month into a savings account.',
    'Use UPI payments (traceable) over cash wherever possible.',
  ],
  social: [
    'Politely request satisfied clients to leave a platform review.',
    'Aim for ≥4.5★ rating across all platforms.',
    'Build repeat client relationships — they boost your credibility score.',
  ],
  risk: [
    'Pay all utility bills and subscriptions on time.',
    'Avoid applying for multiple loans simultaneously (hard enquiries hurt your score).',
    'If you have any outstanding dues, clear them before reapplying.',
  ],
  identity: [
    'Complete full Aadhaar + PAN linkage if not done.',
    'Update your address across all platforms to match Aadhaar.',
    'Complete video KYC on at least one financial app (Paytm Money, CRED, etc.).',
  ],
  temporal: [
    'Maintain consistent gig activity for 6+ consecutive months.',
    'Avoid sudden changes in earning platform or income source.',
    'Re-fetch your PRISM score every 30 days to track your trend.',
  ],
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} Recommendation
 * @property {string}   id
 * @property {string}   type        - 'loan' | 'improvement' | 'insight'
 * @property {string}   title
 * @property {string}   description
 * @property {string}   priority    - 'high' | 'medium' | 'low'
 * @property {string}   category    - dimension id or 'general'
 * @property {string[]} [steps]
 * @property {Object}   [loanProduct]
 */

/**
 * Generate personalised recommendations from a PRISM score result.
 *
 * @param {import('./prismService').PrismScoreResult} scoreResult
 * @returns {Promise<{ loanProducts: Object[], improvements: Recommendation[], insights: Recommendation[] }>}
 */
export async function generateRecommendations(scoreResult) {
  // ── MOCK ──────────────────────────────────────────────────
  await delay(800);

  const { compositeScore, dimensions } = scoreResult;
  const range = getScoreRange(compositeScore);

  // Loan Products for this score tier
  const loanProducts = LOAN_PRODUCTS[range.id] ?? [];

  // Sort dimensions by score ascending — weakest first
  const weakDimensions = [...dimensions].sort((a, b) => a.score - b.score);

  // Generate improvement recommendations for bottom 4 dimensions
  const improvements = weakDimensions.slice(0, 4).map((dim, i) => ({
    id:          `improvement-${dim.id}`,
    type:        'improvement',
    title:       `Improve your ${dim.fullLabel}`,
    description: dim.description,
    priority:    i === 0 ? 'high' : i === 1 ? 'high' : 'medium',
    category:    dim.id,
    score:       dim.score,
    color:       dim.color,
    steps:       IMPROVEMENT_STEPS[dim.key] ?? [],
  }));

  // General insights
  const insights = [
    {
      id:          'insight-refresh',
      type:        'insight',
      title:       'Score refresh reminder',
      description: 'Your PRISM score updates as your financial behaviour changes. Re-fetch in 30 days to track progress.',
      priority:    'low',
      category:    'general',
      color:       '#00b4d8',
    },
    {
      id:          'insight-no-hard-enquiry',
      type:        'insight',
      title:       'Avoid simultaneous loan applications',
      description: 'Applying to multiple lenders in a short window can temporarily reduce your PRISM score due to hard enquiries.',
      priority:    'medium',
      category:    'risk',
      color:       '#f59e0b',
    },
  ];

  return { loanProducts, improvements, insights };
  // ── REAL API ───────────────────────────────────────────────
  // return api.post('/prism/recommendations', { scoreId: scoreResult.id });
}
