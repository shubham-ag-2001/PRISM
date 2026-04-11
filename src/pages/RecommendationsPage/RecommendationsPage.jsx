import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCachedScore } from '../../services/prismService';
import { generateRecommendations } from '../../services/recommendationService';
import { getScoreRange } from '../../constants/scoreRanges';
import { ROUTES } from '../../constants/routes';
import Spinner from '../../components/ui/Spinner';
import '../../styles/pages/RecommendationsPage.css';

// ─── Loan Product Card ──────────────────────────────────────
function LoanCard({ product }) {
  const badgeClass = {
    emerald: 'badge--emerald',
    cyan:    'badge--cyan',
    purple:  'badge--purple',
    gold:    'badge--gold',
  }[product.badgeClr] ?? 'badge--emerald';

  return (
    <article id={product.id} className="loan-card glass-card">
      <div className="loan-card__header">
        <div className="loan-card__logo">{product.logo}</div>
        <span className={`badge ${badgeClass}`}>{product.badge}</span>
      </div>
      <h3 className="loan-card__name">{product.name}</h3>
      <div className="loan-card__type">{product.type}</div>

      <div className="loan-card__details">
        <div className="loan-card__detail">
          <span>Interest Rate</span>
          <strong className="gradient-text">{product.rate}</strong>
        </div>
        <div className="loan-card__detail">
          <span>Loan Amount</span>
          <strong>{product.amount}</strong>
        </div>
        <div className="loan-card__detail">
          <span>Tenure</span>
          <strong>{product.tenure}</strong>
        </div>
      </div>

      <button id={`apply-${product.id}`} className="btn btn--primary btn--full loan-card__cta">
        Apply Now →
      </button>
    </article>
  );
}

// ─── Improvement Card ───────────────────────────────────────
function ImprovementCard({ rec, index }) {
  const [expanded, setExpanded] = useState(index === 0); // first one open

  const priorityClass = {
    high:   'rec-card--high',
    medium: 'rec-card--medium',
    low:    'rec-card--low',
  }[rec.priority];

  return (
    <article id={rec.id} className={`rec-card glass-card ${priorityClass}`} style={{ '--rec-color': rec.color }}>
      <div className="rec-card__header">
        <div className="rec-card__left">
          <span className={`badge ${rec.priority === 'high' ? 'badge--red' : 'badge--gold'}`}>
            {rec.priority === 'high' ? '🔴 High Priority' : '🟡 Medium Priority'}
          </span>
          <h3 className="rec-card__title">{rec.title}</h3>
        </div>
        <div className="rec-card__score-chip" style={{ borderColor: `${rec.color}40`, color: rec.color }}>
          <span className="rec-card__score-label">Current</span>
          <span className="rec-card__score-val">{rec.score}</span>
        </div>
      </div>

      <p className="rec-card__desc">{rec.description}</p>

      <button
        className="rec-card__expand-btn"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <span>{expanded ? 'Hide steps' : 'Show improvement steps'}</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={`rec-card__chevron ${expanded ? 'rec-card__chevron--open' : ''}`}>
          <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {expanded && (
        <ol className="rec-card__steps">
          {rec.steps.map((step, i) => (
            <li key={i} className="rec-card__step">
              <span className="rec-card__step-num">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      )}

      <div className="rec-card__glow" aria-hidden="true" />
    </article>
  );
}

// ─── Insights ────────────────────────────────────────────────
function InsightCard({ insight }) {
  return (
    <div className="insight-card glass-card" style={{ '--insight-color': insight.color }}>
      <div className="insight-card__icon" aria-hidden="true">💡</div>
      <div>
        <div className="insight-card__title">{insight.title}</div>
        <div className="insight-card__desc">{insight.description}</div>
      </div>
    </div>
  );
}

// ─── Recommendations Page ───────────────────────────────────
export default function RecommendationsPage() {
  const navigate                             = useNavigate();
  const [scoreResult, setScoreResult]        = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading]                = useState(true);
  const [error, setError]                    = useState(null);

  useEffect(() => {
    const cached = getCachedScore();
    if (!cached) {
      navigate(ROUTES.DASHBOARD, { replace: true });
      return;
    }
    setScoreResult(cached);

    generateRecommendations(cached)
      .then((recs) => setRecommendations(recs))
      .catch((err) => setError(err.message ?? 'Failed to load recommendations.'))
      .finally(() => setLoading(false));
  }, [navigate]);

  if (!scoreResult) return null;

  const range = getScoreRange(scoreResult.compositeScore);

  return (
    <div className="rec-page">
      <div className="rec-page__bg" aria-hidden="true" />
      <div className="container rec-page__container">

        {/* Page header */}
        <header className="rec-page__header">
          <div className="rec-page__breadcrumb">
            <Link to={ROUTES.DASHBOARD} className="rec-page__back-link">← Dashboard</Link>
            <span>/</span>
            <span>Recommendations</span>
          </div>
          <h1 className="rec-page__title">
            Your Personalised <span className="gradient-text">Action Plan</span>
          </h1>
          <p className="rec-page__subtitle">
            Based on your PRISM score of{' '}
            <strong style={{ color: range.color }}>{scoreResult.compositeScore}</strong>{' '}
            ({range.label}), here's exactly what to do next.
          </p>
        </header>

        {/* Score summary strip */}
        <div className="rec-score-strip glass-card" style={{ borderColor: `${range.color}33` }}>
          <div className="rec-score-strip__score" style={{ color: range.color }}>
            {scoreResult.compositeScore}
          </div>
          <div className="rec-score-strip__divider" />
          <div>
            <div className="rec-score-strip__label" style={{ color: range.color }}>{range.label}</div>
            <div className="rec-score-strip__advice">{range.advice}</div>
          </div>
          <div className="rec-score-strip__dims">
            {scoreResult.dimensions.slice(0, 4).map((d) => (
              <div key={d.id} className="rec-strip-dim">
                <span style={{ color: d.color, fontSize:'0.7rem', fontWeight:700 }}>{d.label}</span>
                <span style={{ color: d.color, fontWeight:800, fontSize:'0.9rem' }}>{d.score}</span>
              </div>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="rec-page__loading">
            <Spinner size="lg" />
            <p>Generating your personalised recommendations…</p>
          </div>
        ) : error ? (
          <div className="rec-page__error" role="alert">{error}</div>
        ) : (
          <>
            {/* Loan Products */}
            {recommendations.loanProducts.length > 0 && (
              <section className="rec-section" aria-label="Loan products available for your score">
                <div className="rec-section__header">
                  <h2 className="rec-section__title">🏦 Loan Products You Can Access</h2>
                  <p className="rec-section__sub">Based on your PRISM score of {scoreResult.compositeScore}, these lenders are likely to approve your application.</p>
                </div>
                <div className="loan-cards-grid">
                  {recommendations.loanProducts.map((p) => <LoanCard key={p.id} product={p} />)}
                </div>
              </section>
            )}

            {recommendations.loanProducts.length === 0 && (
              <div className="rec-no-loans glass-card">
                <div className="rec-no-loans__icon">🚧</div>
                <h3>Build your score first</h3>
                <p>Your current PRISM score is below the threshold for most loan products. Follow the improvement steps below for 60–90 days, then re-fetch your score.</p>
              </div>
            )}

            {/* Improvement Steps */}
            <section className="rec-section" aria-label="Score improvement recommendations">
              <div className="rec-section__header">
                <h2 className="rec-section__title">📈 How to Improve Your Score</h2>
                <p className="rec-section__sub">Targeted actions for your weakest dimensions, sorted by impact.</p>
              </div>
              <div className="rec-improvements">
                {recommendations.improvements.map((rec, i) => (
                  <ImprovementCard key={rec.id} rec={rec} index={i} />
                ))}
              </div>
            </section>

            {/* Insights */}
            <section className="rec-section" aria-label="Score insights">
              <h2 className="rec-section__title">💡 Quick Insights</h2>
              <div className="rec-insights">
                {recommendations.insights.map((ins) => (
                  <InsightCard key={ins.id} insight={ins} />
                ))}
              </div>
            </section>

            {/* Re-fetch CTA */}
            <div className="rec-refresh-card glass-card">
              <div>
                <h3 className="rec-refresh-card__title">Track your progress</h3>
                <p className="rec-refresh-card__sub">
                  Next score refresh: <strong>{new Date(scoreResult.nextRefreshAt).toLocaleDateString('en-IN', { dateStyle: 'long' })}</strong>
                </p>
              </div>
              <Link to={ROUTES.DASHBOARD} id="rec-refetch-btn" className="btn btn--secondary">← Re-fetch Score</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
