import { useScrollReveal } from '../hooks/useScrollReveal';
import './FeaturesSection.css';

const FEATURES = [
  {
    id: 'feat-realtime',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M4 14h3l3-7 4 14 3-9 2 5 2-3h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: 'emerald',
    label: 'Real-time Data',
    title: 'Live Score Updates',
    description:
      'Your score refreshed directly from bureau APIs. No stale cached data — see changes the moment they happen.',
    stat: '< 8s',
    statLabel: 'Avg. fetch time',
  },
  {
    id: 'feat-security',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M14 3L5 7v7c0 5 4 9.5 9 11 5-1.5 9-6 9-11V7L14 3z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 14l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: 'cyan',
    label: 'Bank-grade Security',
    title: '256-bit SSL Encryption',
    description:
      'Your PAN and Aadhaar data encrypted end-to-end. We never store your sensitive credentials. Zero-knowledge architecture.',
    stat: '99.9%',
    statLabel: 'Uptime SLA',
  },
  {
    id: 'feat-bureaus',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="3" y="8" width="22" height="14" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M3 13h22M9 18h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M8 8V6a6 6 0 0112 0v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    color: 'purple',
    label: 'All 4 Bureaus',
    title: 'Complete Bureau Coverage',
    description:
      'Pull scores from CIBIL, Experian, Equifax and CRIF Highmark simultaneously. One login, complete picture.',
    stat: '4',
    statLabel: 'Bureaus covered',
  },
  {
    id: 'feat-insights',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M4 20l6-6 4 4 10-12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
    color: 'gold',
    label: 'AI-Powered',
    title: 'Personalized Insights',
    description:
      'Our AI analyzes 50+ factors to tell you exactly what to do next — whether that is paying down debt or disputing errors.',
    stat: '50+',
    statLabel: 'Score factors analyzed',
  },
  {
    id: 'feat-alerts',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M14 3v2M7 6.5L8.5 8M3 14h2M22 6.5L20.5 8M25 14h-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M8 18c0-3.3 2.7-6 6-6s6 2.7 6 6v1H8v-1z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11 19v1a3 3 0 006 0v-1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    color: 'cyan',
    label: 'Smart Alerts',
    title: 'Instant Notifications',
    description:
      'Get push and email alerts the moment your score changes, a new inquiry appears, or a suspicious account is detected.',
    stat: '24/7',
    statLabel: 'Score monitoring',
  },
  {
    id: 'feat-report',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="5" y="3" width="18" height="22" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M9 9h10M9 13h10M9 17h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    color: 'emerald',
    label: 'Full Report',
    title: 'Detailed Credit Report',
    description:
      'Download your full credit report in PDF. Review all accounts, inquiries, derogatory marks, and payment history in one place.',
    stat: 'Free',
    statLabel: 'Full PDF download',
  },
];

const COLOR_MAP = {
  emerald: {
    bg: 'rgba(0, 214, 143, 0.08)',
    border: 'rgba(0, 214, 143, 0.15)',
    icon: '#00d68f',
    glow: 'rgba(0, 214, 143, 0.12)',
  },
  cyan: {
    bg: 'rgba(0, 180, 216, 0.08)',
    border: 'rgba(0, 180, 216, 0.15)',
    icon: '#00b4d8',
    glow: 'rgba(0, 180, 216, 0.12)',
  },
  purple: {
    bg: 'rgba(124, 58, 237, 0.08)',
    border: 'rgba(124, 58, 237, 0.15)',
    icon: '#7c3aed',
    glow: 'rgba(124, 58, 237, 0.12)',
  },
  gold: {
    bg: 'rgba(245, 158, 11, 0.08)',
    border: 'rgba(245, 158, 11, 0.15)',
    icon: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.12)',
  },
};

function FeatureCard({ feature, index }) {
  const colors = COLOR_MAP[feature.color];
  return (
    <article
      id={feature.id}
      className={`feature-card glass-card reveal reveal-delay-${(index % 4) + 1}`}
      style={{ '--card-glow': colors.glow }}
    >
      <div
        className="feature-card__icon"
        style={{ background: colors.bg, border: `1px solid ${colors.border}`, color: colors.icon }}
        aria-hidden="true"
      >
        {feature.icon}
      </div>

      <div className="feature-card__label" style={{ color: colors.icon }}>
        {feature.label}
      </div>
      <h3 className="feature-card__title">{feature.title}</h3>
      <p className="feature-card__desc">{feature.description}</p>

      <div className="feature-card__stat">
        <span className="feature-card__stat-value" style={{ color: colors.icon }}>
          {feature.stat}
        </span>
        <span className="feature-card__stat-label">{feature.statLabel}</span>
      </div>

      <div className="feature-card__glow" aria-hidden="true" />
    </article>
  );
}

export default function FeaturesSection() {
  const sectionRef = useScrollReveal();

  return (
    <section id="features" className="section features-section" ref={sectionRef}>
      <div className="container">
        <div className="features-section__header">
          <span className="section-label reveal">Why 2M+ trust PRISM</span>
          <h2 className="section-title reveal reveal-delay-1">
            Everything you need to <span>master your credit</span>
          </h2>
          <p className="section-subtitle reveal reveal-delay-2">
            From real-time bureau pulls to AI-driven recommendations — PRISM gives
            you the complete credit intelligence dashboard.
          </p>
        </div>

        <div className="features-grid" role="list">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.id} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
