import { useCountUp } from '../hooks/useCountUp';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './StatsSection.css';

const STATS = [
  { id: 'stat-users', value: 2100000, suffix: '+', label: 'Active Users', icon: '👥', color: 'emerald' },
  { id: 'stat-scores', value: 98, suffix: '%', label: 'Accuracy Rate', icon: '🎯', color: 'cyan' },
  { id: 'stat-time', value: 8, suffix: 's', label: 'Avg. Fetch Time', icon: '⚡', color: 'purple' },
  { id: 'stat-bureaus', value: 4, suffix: '', label: 'Bureaus Covered', icon: '🏦', color: 'gold' },
  { id: 'stat-savings', value: 340, suffix: 'Cr+', label: 'Loans Facilitated', icon: '💰', color: 'emerald' },
  { id: 'stat-rating', value: 48, suffix: '/5★', label: 'Average Rating', icon: '⭐', color: 'gold' },
];

// Internal: Formats value for special cases
function formatValue(value, suffix) {
  if (value >= 1000000) {
    return (value / 1000000).toFixed(1) + 'M' + suffix;
  }
  return value.toLocaleString() + suffix;
}

function StatCard({ stat }) {
  const displayValue = formatValue(stat.value, stat.suffix);
  const { ref } = useCountUp(1, 1500); // trigger animation on viewport

  const borderColors = {
    emerald: 'rgba(0, 214, 143, 0.2)',
    cyan: 'rgba(0, 180, 216, 0.2)',
    purple: 'rgba(124, 58, 237, 0.2)',
    gold: 'rgba(245, 158, 11, 0.2)',
  };

  const glowColors = {
    emerald: 'rgba(0, 214, 143, 0.06)',
    cyan: 'rgba(0, 180, 216, 0.06)',
    purple: 'rgba(124, 58, 237, 0.06)',
    gold: 'rgba(245, 158, 11, 0.06)',
  };

  return (
    <div
      id={stat.id}
      ref={ref}
      className={`stat-card glass-card stat-card--${stat.color} reveal`}
      style={{
        '--stat-border': borderColors[stat.color],
        '--stat-glow': glowColors[stat.color],
      }}
    >
      <div className="stat-card__icon" aria-hidden="true">{stat.icon}</div>
      <div className="stat-card__value gradient-text">{displayValue}</div>
      <div className="stat-card__label">{stat.label}</div>
      <div className="stat-card__bg-glow" aria-hidden="true" />
    </div>
  );
}

export default function StatsSection() {
  const sectionRef = useScrollReveal();

  return (
    <section id="bureaus" className="section stats-section" ref={sectionRef}>
      {/* Background stripes */}
      <div className="stats-section__bg" aria-hidden="true" />

      <div className="container">
        <div className="stats-section__header reveal">
          <span className="section-label">By the Numbers</span>
        </div>

        <div className="stats-grid">
          {STATS.map((stat, i) => (
            <div key={stat.id} className={`reveal reveal-delay-${(i % 3) + 1}`}>
              <StatCard stat={stat} />
            </div>
          ))}
        </div>

        {/* Bureau logos strip */}
        <div className="bureau-strip reveal">
          <div className="bureau-strip__label">Pulling live data from</div>
          <div className="bureau-strip__logos" role="list" aria-label="Credit bureau partners">
            {[
              { name: 'CIBIL', color: '#00d68f', desc: "India's #1 bureau" },
              { name: 'Experian', color: '#00b4d8', desc: 'Global leader' },
              { name: 'Equifax', color: '#7c3aed', desc: 'Trusted since 1899' },
              { name: 'CRIF', color: '#f59e0b', desc: 'Highmark bureau' },
            ].map((bureau) => (
              <div
                key={bureau.name}
                className="bureau-logo glass-card"
                role="listitem"
                aria-label={`${bureau.name}: ${bureau.desc}`}
              >
                <div
                  className="bureau-logo__dot"
                  style={{ background: bureau.color }}
                  aria-hidden="true"
                />
                <span className="bureau-logo__name" style={{ color: bureau.color }}>
                  {bureau.name}
                </span>
                <span className="bureau-logo__desc">{bureau.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
