/**
 * demoData.js — All mock data for the demo user account.
 *
 * Single source of truth: credentials, profile, score, and recommendations.
 * Import from here wherever demo-specific data is needed.
 *
 * @module constants/demoData
 */

// ---------------------------------------------------------------------------
// Demo credentials (shown on the login page as a hint)
// ---------------------------------------------------------------------------
export const DEMO_CREDENTIALS = Object.freeze({
  email:    'demo@prism.com',
  password: 'Prism@123',
  pan:      'DEMO01234F',
  aadhaar:  '987654321012',
  phone:    '9999999999',
});

// ---------------------------------------------------------------------------
// Demo user profile
// ---------------------------------------------------------------------------
export const DEMO_USER = Object.freeze({
  id:        'usr_demo001',
  email:     DEMO_CREDENTIALS.email,
  phone:     DEMO_CREDENTIALS.phone,
  fullName:  'Ramesh Kumar',
  platform:  'Swiggy',
  gigRole:   'Delivery Partner',
  kycDone:   true,
  isDemo:    true,
  createdAt: '2024-06-01T00:00:00.000Z',
});

// ---------------------------------------------------------------------------
// Demo PRISM Score Result — composite 751, "Very Good" tier
//
// Dimension weights must sum to 1.0.
// Weighted avg of scores below ≈ 751.
// ---------------------------------------------------------------------------
const FETCH_DATE     = new Date('2026-04-11T18:00:00.000Z').toISOString();
const REFRESH_DATE   = new Date('2026-05-11T18:00:00.000Z').toISOString();

export const DEMO_SCORE_RESULT = Object.freeze({
  compositeScore: 751,
  fetchedAt:      FETCH_DATE,
  nextRefreshAt:  REFRESH_DATE,
  meta: {
    pan:          DEMO_CREDENTIALS.pan,
    aadhaarLast4: DEMO_CREDENTIALS.aadhaar.slice(-4),
    phone:        DEMO_CREDENTIALS.phone,
  },
  dimensions: [
    {
      id:          'income',
      key:         'income',
      label:       'Income',
      fullLabel:   'Income Regularity',
      weight:      0.22,
      color:       '#00d68f',
      score:       760,
      description: 'Measures earning consistency, monthly income volume, and source diversity across gig platforms.',
      factors:     ['Average monthly earnings', 'Income regularity (no long gaps)', 'Number of earning platforms', 'Income growth trend'],
    },
    {
      id:          'activity',
      key:         'activity',
      label:       'Activity',
      fullLabel:   'Platform Activity',
      weight:      0.18,
      color:       '#00b4d8',
      score:       718,   // ← weakest — will be primary improvement target
      description: 'Captures job completion rates, platform engagement, and the volume of verified gig transactions.',
      factors:     ['Job completion rate', 'Active days per month', 'Verified gig transactions', 'Multi-platform presence'],
    },
    {
      id:          'spending',
      key:         'spending',
      label:       'Spending',
      fullLabel:   'Spending Discipline',
      weight:      0.16,
      color:       '#7c3aed',
      score:       750,
      description: 'Analyses expense-to-income ratio, discretionary vs. essential spending, and savings behaviour.',
      factors:     ['Expense-to-income ratio', 'Consistent savings pattern', 'Emergency fund presence', 'Avoidance of impulsive spending'],
    },
    {
      id:          'social',
      key:         'social',
      label:       'Social',
      fullLabel:   'Social Credibility',
      weight:      0.12,
      color:       '#f59e0b',
      score:       785,   // ← strong — good ratings
      description: 'Evaluates peer ratings, employer feedback, and professional network credibility on gig platforms.',
      factors:     ['Average customer rating', 'Number of client reviews', 'Repeat client rate', 'Platform reputation score'],
    },
    {
      id:          'risk',
      key:         'risk',
      label:       'Risk',
      fullLabel:   'Risk Profile',
      weight:      0.16,
      color:       '#ef4444',
      score:       748,
      description: 'Assesses financial incidents, payment delays, and overall risk indicators in financial behaviour.',
      factors:     ['Absence of payment defaults', 'No fraudulent activity flags', 'Stable earning sources', 'Low exposure to high-risk products'],
    },
    {
      id:          'identity',
      key:         'identity',
      label:       'Identity',
      fullLabel:   'Identity Strength',
      weight:      0.08,
      color:       '#a855f7',
      score:       810,   // ← strong — KYC complete
      description: 'Verifies KYC completeness, Aadhaar/PAN linkage, address stability, and document authenticity.',
      factors:     ['Aadhaar + PAN linkage', 'Address verification', 'KYC completeness score', 'Cross-bureau identity match'],
    },
    {
      id:          'temporal',
      key:         'temporal',
      label:       'Temporal',
      fullLabel:   'Temporal Consistency',
      weight:      0.08,
      color:       '#06b6d4',
      score:       695,   // ← second weakest — needs more consistent history
      description: 'Tracks how consistent financial behaviour has been over the past 6–24 months.',
      factors:     ['Score stability over 12 months', 'Behavioural trend direction', 'Seasonality adjustment', 'Long-term gig tenure'],
    },
  ],
});

// ---------------------------------------------------------------------------
// Demo Recommendations
// ---------------------------------------------------------------------------
export const DEMO_RECOMMENDATIONS = Object.freeze({
  loanProducts: [
    {
      id:       'loan-axis-personal',
      name:     'Axis Bank Personal Loan',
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
      name:     'Kotak Flexi Gig Loan',
      type:     'Gig Worker Loan',
      rate:     '13.0% p.a.',
      amount:   '₹10L',
      tenure:   'Up to 4 years',
      badge:    'Gig-Friendly',
      badgeClr: 'purple',
      logo:     'KBL',
    },
    {
      id:       'loan-incred',
      name:     'InCred Instant Personal',
      type:     'Personal Loan',
      rate:     '14.5% p.a.',
      amount:   '₹5L',
      tenure:   'Up to 3 years',
      badge:    'Fast Approval',
      badgeClr: 'gold',
      logo:     'INC',
    },
  ],

  improvements: [
    {
      id:          'improvement-activity',
      type:        'improvement',
      title:       'Complete 10 more deliveries this month',
      description: 'Your Activity score is 718 — just 32 points away from hitting the "Good" band. Completing at least 10 more Swiggy deliveries this month will push your job-completion count above the monthly threshold PRISM tracks.',
      priority:    'high',
      category:    'activity',
      score:       718,
      color:       '#00b4d8',
      steps: [
        'Log in to Swiggy Partner App and check your monthly delivery count.',
        'Aim for 30+ deliveries per month consistently — PRISM tracks the 90-day rolling average.',
        'Accept orders during peak hours (12–2 PM and 7–10 PM) to maximise completion rate.',
        'Avoid cancelling accepted orders — each cancellation slightly reduces your Activity score.',
        'Register on a second platform (e.g., Zomato or Blinkit) to diversify your activity signal.',
      ],
    },
    {
      id:          'improvement-temporal',
      type:        'improvement',
      title:       'Stay active for 2 more consecutive months',
      description: "Your Temporal Consistency score is 695, which means your financial behaviour hasn't been stable for long enough. You're just 2 months away from completing a 6-month consistent activity window — a key PRISM milestone.",
      priority:    'high',
      category:    'temporal',
      score:       695,
      color:       '#06b6d4',
      steps: [
        'Don\'t take a break of more than 5 consecutive days from gig activity.',
        'Ensure your earnings reach your linked bank account every week — irregular transfers hurt the temporal signal.',
        'Avoid switching platforms abruptly. If you join a new platform, keep the old one active too.',
        'Re-fetch your PRISM score in 30 days to track the improvement.',
        'Maintain your current good behaviour — PRISM rewards consistency, not just volume.',
      ],
    },
    {
      id:          'improvement-spending',
      type:        'improvement',
      title:       'Save ₹1,000 more this month',
      description: 'Your Spending score of 750 is good, but adding a consistent saving habit will push it above 790. PRISM rewards users who regularly transfer even small amounts into savings.',
      priority:    'medium',
      category:    'spending',
      score:       750,
      color:       '#7c3aed',
      steps: [
        'Set up an auto-transfer of ₹500–₹1,000/month to a savings account or Paytm Money.',
        'Use UPI for all payments — cash transactions are invisible to PRISM.',
        'Reduce food delivery orders (ironic but true!) by 20% — discretionary spending is tracked.',
        'Try the 50-30-20 rule: 50% needs, 30% wants, 20% savings.',
      ],
    },
    {
      id:          'improvement-risk',
      type:        'improvement',
      title:       'Avoid new loan applications for 60 days',
      description: 'Your Risk score is 748 — solid, but each hard enquiry from a loan application temporarily reduces it. Let your profile stabilise before applying for credit.',
      priority:    'medium',
      category:    'risk',
      score:       748,
      color:       '#ef4444',
      steps: [
        'Do not apply to multiple lenders simultaneously — even soft pre-approvals can count.',
        'Pay all utility bills (electricity, mobile, internet) on or before the due date.',
        'Close or reduce usage of any revolving credit (credit cards) you have.',
        'After 60 days, apply to just one lender at a time.',
      ],
    },
  ],

  insights: [
    {
      id:          'insight-social-strength',
      type:        'insight',
      title:       '⭐ Great news — your Social score is in the top 20%!',
      description: 'Your Social Credibility score of 785 means clients rate you highly and you likely have excellent repeat business. This is one of the strongest positive signals in your PRISM report. Keep asking satisfied customers for reviews.',
      priority:    'low',
      category:    'social',
      color:       '#f59e0b',
    },
    {
      id:          'insight-identity-complete',
      type:        'insight',
      title:       '🪪 Your Identity verification is nearly perfect (810)',
      description: 'Your KYC is complete and fully linked. Both Aadhaar and PAN are verified and cross-matched, giving lenders maximum confidence in your identity. No action required here.',
      priority:    'low',
      category:    'identity',
      color:       '#a855f7',
    },
    {
      id:          'insight-refresh',
      type:        'insight',
      title:       '📅 Re-fetch your score in 30 days',
      description: 'After completing the Activity and Temporal improvements above, your PRISM score is projected to reach 800+ — unlocking premium loan products from HDFC and SBI. Schedule a re-fetch on 11 May 2026.',
      priority:    'medium',
      category:    'general',
      color:       '#00b4d8',
    },
  ],
});
