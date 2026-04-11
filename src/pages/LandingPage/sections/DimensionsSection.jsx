import { useScrollReveal } from '../../../hooks/useScrollReveal';

const DIMENSIONS = [
  { label: 'Income',               icon: '💰', color: '#00d68f', desc: 'Earning regularity, volume & platform diversity' },
  { label: 'Activity',             icon: '⚡', color: '#00b4d8', desc: 'Job completion rate & gig platform engagement' },
  { label: 'Spending',             icon: '📊', color: '#7c3aed', desc: 'Expense discipline, savings ratio & UPI patterns' },
  { label: 'Social',               icon: '⭐', color: '#f59e0b', desc: 'Client ratings, reviews & repeat business rate' },
  { label: 'Risk',                 icon: '🛡️', color: '#ef4444', desc: 'Payment behaviour & absence of financial incidents' },
  { label: 'Identity',             icon: '🪪', color: '#a855f7', desc: 'KYC completeness, Aadhaar + PAN linkage strength' },
  { label: 'Temporal Consistency', icon: '📅', color: '#06b6d4', desc: 'Behavioural stability across 6–24 month horizon' },
];

export default function DimensionsSection() {
  const ref = useScrollReveal();

  return (
    <section id="dimensions" className="section lp-dimensions" ref={ref}>
      <div className="lp-dimensions__bg" aria-hidden="true" />
      <div className="container">
        <div className="lp-dimensions__header text-center">
          <span className="section-label reveal">The PRISM Formula</span>
          <h2 className="section-title reveal reveal-delay-1">
            7 Dimensions, <span className="gradient-text">One Score</span>
          </h2>
          <p className="section-subtitle reveal reveal-delay-2" style={{ margin: '0 auto' }}>
            Unlike CIBIL which relies on loan repayment history, PRISM measures the behavioural
            and economic dimensions that actually describe a gig worker's creditworthiness.
          </p>
        </div>

        <div className="lp-dims-grid">
          {DIMENSIONS.map((dim, i) => (
            <article
              key={dim.label}
              className={`lp-dim-card glass-card glass-card--hover reveal reveal-delay-${(i % 4) + 1}`}
              style={{ '--dim-color': dim.color }}
            >
              <div className="lp-dim-card__icon" aria-hidden="true">{dim.icon}</div>
              <div>
                <h3 className="lp-dim-card__label" style={{ color: dim.color }}>{dim.label}</h3>
                <p className="lp-dim-card__desc">{dim.desc}</p>
              </div>
              <div className="lp-dim-card__bar-track">
                <div className="lp-dim-card__bar-fill" style={{ background: dim.color }} />
              </div>
              <div className="lp-dim-card__glow" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
