import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePrismScore } from '../../hooks/usePrismScore';
import { getScoreRange, scoreToAngle } from '../../constants/scoreRanges';
import { PRISM_DIMENSIONS } from '../../constants/prismDimensions';
import { validateScoreFetchForm } from '../../utils/validators';
import { ROUTES } from '../../constants/routes';
import { DEMO_CREDENTIALS } from '../../constants/demoData';
import Spinner from '../../components/ui/Spinner';
import '../../styles/pages/DashboardPage.css';

// ─── Demo Mode Banner ────────────────────────────────────────
function DemoModeBanner() {
  return (
    <div className="demo-banner" role="note">
      <span className="demo-banner__icon" aria-hidden="true">🎯</span>
      <div className="demo-banner__text">
        <strong>Demo Mode</strong> — You are logged in as Ramesh Kumar (demo@prism.com).
        KYC fields are pre-filled. Click <em>Fetch My PRISM Score</em> to see the full flow.
      </div>
    </div>
  );
}

// ─── Score Gauge SVG ────────────────────────────────────────
function PrismGauge({ score, color }) {
  const cx = 130, cy = 130, r = 100;
  const angle  = scoreToAngle(score);
  const toRad  = (deg) => (deg * Math.PI) / 180;
  const startA = 180;

  const arcPath = (endAngle) => {
    const s = toRad(startA);
    const e = toRad(startA + endAngle);
    const x1 = cx + r * Math.cos(s), y1 = cy + r * Math.sin(s);
    const x2 = cx + r * Math.cos(e), y2 = cy + r * Math.sin(e);
    return `M ${x1} ${y1} A ${r} ${r} 0 ${endAngle > 180 ? 1 : 0} 1 ${x2} ${y2}`;
  };

  const needleA  = toRad(startA + angle);
  const tipX     = cx + (r - 12) * Math.cos(needleA);
  const tipY     = cy + (r - 12) * Math.sin(needleA);
  const range    = getScoreRange(score);

  return (
    <div className="dash-gauge" role="img" aria-label={`PRISM Score: ${score} — ${range.label}`}>
      <svg viewBox="0 0 260 160" className="dash-gauge__svg" aria-hidden="true">
        <defs>
          <linearGradient id="gauge-grad-fill" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#ef4444" />
            <stop offset="30%"  stopColor="#f59e0b" />
            <stop offset="60%"  stopColor="#7c3aed" />
            <stop offset="80%"  stopColor="#00b4d8" />
            <stop offset="100%" stopColor="#00d68f" />
          </linearGradient>
          <filter id="gauge-glow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        {/* Track */}
        <path d={arcPath(180)} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="16" strokeLinecap="round"/>
        {/* Filled arc */}
        {angle > 0 && <path d={arcPath(angle)} fill="none" stroke="url(#gauge-grad-fill)" strokeWidth="16" strokeLinecap="round" filter="url(#gauge-glow)"/>}
        {/* Needle */}
        <line x1={cx} y1={cy} x2={tipX} y2={tipY} stroke={color} strokeWidth="3" strokeLinecap="round" filter="url(#gauge-glow)"/>
        <circle cx={cx} cy={cy} r="7" fill={color} filter="url(#gauge-glow)"/>
        <circle cx={cx} cy={cy} r="3.5" fill="var(--clr-bg-primary)"/>
        {/* Labels */}
        <text x="18"  y="148" fill="var(--clr-text-muted)" fontSize="10" fontFamily="Inter,sans-serif" fontWeight="500">300</text>
        <text x="222" y="148" fill="var(--clr-text-muted)" fontSize="10" fontFamily="Inter,sans-serif" fontWeight="500">850</text>
      </svg>
      <div className="dash-gauge__overlay">
        <div className="dash-gauge__score" style={{ color }}>{score}</div>
        <div className="dash-gauge__label" style={{ color }}>{range.label}</div>
        <div className="dash-gauge__sub">PRISM Score</div>
      </div>
    </div>
  );
}

// ─── Dimension Bar ─────────────────────────────────────────
function DimensionBar({ dim }) {
  const pct = Math.round(((dim.score - 300) / 550) * 100);
  return (
    <div className="dim-bar">
      <div className="dim-bar__header">
        <span className="dim-bar__label" style={{ color: dim.color }}>{dim.fullLabel}</span>
        <span className="dim-bar__score" style={{ color: dim.color }}>{dim.score}</span>
      </div>
      <div className="dim-bar__track">
        <div className="dim-bar__fill" style={{ width: `${pct}%`, background: dim.color }} />
      </div>
      <div className="dim-bar__weight">Weight: {Math.round(dim.weight * 100)}%</div>
    </div>
  );
}

// ─── Fetch Form ─────────────────────────────────────────────
function ScoreFetchForm({ onFetched }) {
  const { user }                = useAuth();
  const { fetch, loading, error } = usePrismScore();
  const isDemo = user?.isDemo === true;

  const [values, setValues] = useState({
    phone:   isDemo ? DEMO_CREDENTIALS.phone   : (user?.phone ?? ''),
    aadhaar: isDemo ? DEMO_CREDENTIALS.aadhaar : '',
    pan:     isDemo ? DEMO_CREDENTIALS.pan      : '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const val = e.target.name === 'pan' ? e.target.value.toUpperCase() : e.target.value;
    setValues((v) => ({ ...v, [e.target.name]: val }));
    setErrors((er) => ({ ...er, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateScoreFetchForm(values);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const result = await fetch(values);
    if (result) onFetched(result);
    // usePrismScore caches result — component will re-render via scoreResult
  };

  return (
    <div className="fetch-panel glass-card">
      {isDemo && <DemoModeBanner />}
      <div className="fetch-panel__header">
        <div className="fetch-panel__icon" aria-hidden="true">🪪</div>
        <div>
          <h2 className="fetch-panel__title">Fetch Your PRISM Score</h2>
          <p className="fetch-panel__sub">
            Enter your KYC details below. Data is encrypted and never stored after scoring.
          </p>
        </div>
      </div>

      <form className="fetch-form" onSubmit={handleSubmit} noValidate aria-label="PRISM score fetch form">
        <div className="fetch-form__grid">
          {/* Phone */}
          <div className="form-field">
            <label htmlFor="fetch-phone" className="form-label">
              Mobile Number
              <span className="form-label__hint">Used for identity verification</span>
            </label>
            <div className="form-input-group">
              <span className="form-input-prefix">+91</span>
              <input id="fetch-phone" name="phone" type="tel" className={`form-input form-input--prefixed ${errors.phone ? 'form-input--error' : ''}`}
                placeholder="9876543210" value={values.phone} onChange={handleChange} maxLength={10} autoComplete="tel" />
            </div>
            {errors.phone && <span className="form-error" role="alert">{errors.phone}</span>}
          </div>

          {/* PAN */}
          <div className="form-field">
            <label htmlFor="fetch-pan" className="form-label">
              PAN Number
              <span className="form-label__hint">Used for bureau data mapping</span>
            </label>
            <input id="fetch-pan" name="pan" type="text" className={`form-input ${errors.pan ? 'form-input--error' : ''}`}
              placeholder="ABCDE1234F" value={values.pan} onChange={handleChange} maxLength={10}
              autoComplete="off" spellCheck={false} />
            {errors.pan && <span className="form-error" role="alert">{errors.pan}</span>}
          </div>

          {/* Aadhaar */}
          <div className="form-field fetch-form__field--full">
            <label htmlFor="fetch-aadhaar" className="form-label">
              Aadhaar Number
              <span className="form-label__hint">12-digit number — never stored</span>
            </label>
            <input id="fetch-aadhaar" name="aadhaar" type="text" className={`form-input ${errors.aadhaar ? 'form-input--error' : ''}`}
              placeholder="XXXX XXXX XXXX" value={values.aadhaar} onChange={handleChange} maxLength={12}
              autoComplete="off" inputMode="numeric" />
            {errors.aadhaar && <span className="form-error" role="alert">{errors.aadhaar}</span>}
          </div>
        </div>

        {error && (
          <div className="fetch-form__api-err" role="alert">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#ef4444" strokeWidth="1.3"/><path d="M7 4v4M7 9.5v.5" stroke="#ef4444" strokeWidth="1.3" strokeLinecap="round"/></svg>
            {error}
          </div>
        )}

        <div className="fetch-form__footer">
          <div className="fetch-form__trust">
            {['🔒 SSL encrypted', '🚫 Not stored', '✅ Zero credit impact'].map((t) => (
              <span key={t} className="fetch-form__trust-item">{t}</span>
            ))}
          </div>
          <button id="fetch-score-btn" type="submit" className="btn btn--primary btn--lg" disabled={loading}>
            {loading
              ? <><Spinner size="sm" color="#050b18"/><span>Analysing your profile…</span></>
              : <><span>Fetch My PRISM Score</span>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </>
            }
          </button>
        </div>
      </form>

      {loading && (
        <div className="fetch-progress" aria-live="polite">
          <div className="fetch-progress__steps">
            {['Verifying identity…', 'Querying 7 dimensions…', 'Computing composite score…'].map((s, i) => (
              <div key={s} className="fetch-progress__step" style={{ animationDelay: `${i * 0.7}s` }}>
                <span className="fetch-progress__dot" />
                <span>{s}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Score Result View ──────────────────────────────────────
function ScoreResult({ result, onReFetch }) {
  const navigate = useNavigate();
  const range    = getScoreRange(result.compositeScore);

  return (
    <div className="score-result">
      {/* Top banner */}
      <div className="score-result__banner glass-card" style={{ borderColor: `${range.color}33` }}>
        <div className="score-result__banner-left">
          <PrismGauge score={result.compositeScore} color={range.color} />
        </div>
        <div className="score-result__banner-right">
          <div style={{ display:'flex', gap:'0.5rem', alignItems:'center', flexWrap:'wrap' }}>
            <span className="badge" style={{ background: `${range.color}18`, color: range.color, border: `1px solid ${range.color}33` }}>
              {range.label}
            </span>
            {result.meta?.pan === DEMO_CREDENTIALS.pan && (
              <span className="badge badge--gold">🎯 Demo Result</span>
            )}
          </div>
          <h2 className="score-result__heading">Your PRISM Score</h2>
          <p className="score-result__range-advice">{range.advice}</p>
          <div className="score-result__meta">
            <span>PAN: {result.meta.pan}</span>
            <span>•</span>
            <span>Aadhaar: •••• •••• {result.meta.aadhaarLast4}</span>
            <span>•</span>
            <span>Fetched: {new Date(result.fetchedAt).toLocaleString('en-IN', { dateStyle:'medium', timeStyle:'short' })}</span>
          </div>
          <div className="score-result__actions">
            <button id="view-recommendations-btn" className="btn btn--primary" onClick={() => navigate(ROUTES.RECOMMENDATIONS)}>
              View My Recommendations →
            </button>
            <button id="refetch-score-btn" className="btn btn--secondary btn--sm" onClick={onReFetch}>
              Re-fetch Score
            </button>
          </div>
        </div>
      </div>

      {/* Dimension breakdown */}
      <div className="score-result__dims-section">
        <h3 className="score-result__dims-title">Score Breakdown by Dimension</h3>
        <div className="score-result__dims-grid">
          {result.dimensions.map((dim) => (
            <div key={dim.id} className="dim-detail-card glass-card">
              <div className="dim-detail-card__header">
                <span className="dim-detail-card__label" style={{ color: dim.color }}>{dim.fullLabel}</span>
                <span className="dim-detail-card__score" style={{ color: dim.color }}>{dim.score}</span>
              </div>
              <div className="dim-detail-card__bar-track">
                <div className="dim-detail-card__bar-fill" style={{ width:`${((dim.score-300)/550)*100}%`, background: dim.color }} />
              </div>
              <p className="dim-detail-card__desc">{dim.description}</p>
              <div className="dim-detail-card__weight">
                <span>Weight in composite:</span>
                <strong style={{ color: dim.color }}>{Math.round(dim.weight * 100)}%</strong>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next refresh */}
      <div className="score-result__refresh-note">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.5" stroke="var(--clr-text-muted)" strokeWidth="1.3"/><path d="M8 5v3l2 2" stroke="var(--clr-text-muted)" strokeWidth="1.3" strokeLinecap="round"/></svg>
        <span>Next score refresh available: <strong>{new Date(result.nextRefreshAt).toLocaleDateString('en-IN', { dateStyle:'long' })}</strong></span>
      </div>
    </div>
  );
}

// ─── Dashboard Page ─────────────────────────────────────────
export default function DashboardPage() {
  const { user }                         = useAuth();
  const { scoreResult, loading, fetch: fetchScore, reset } = usePrismScore();
  // Demo users land directly on the score since it's pre-seeded on login
  const [showFetch, setShowFetch]        = useState(!scoreResult);

  const handleFetched = () => {
    setShowFetch(false);
  };

  return (
    <div className="dash-page">
      <div className="dash-page__bg" aria-hidden="true" />
      <div className="container dash-page__container">
        {/* Page header */}
        <header className="dash-page__header">
          <div>
            <h1 className="dash-page__title">
              {scoreResult ? 'Your PRISM Dashboard' : `Welcome, ${user?.fullName?.split(' ')[0] ?? 'there'} 👋`}
            </h1>
            <p className="dash-page__subtitle">
              {scoreResult
                ? 'Your credit intelligence report is ready. Scroll down to see your dimension breakdown.'
                : 'Enter your KYC details below to fetch your PRISM score across all 7 dimensions.'}
            </p>
          </div>
          {scoreResult && (
            <Link to={ROUTES.RECOMMENDATIONS} id="header-rec-link" className="btn btn--primary">
              My Recommendations →
            </Link>
          )}
        </header>

        {/* Content */}
        {(showFetch || !scoreResult) ? (
          <ScoreFetchForm onFetched={handleFetched} />
        ) : (
          <ScoreResult result={scoreResult} onReFetch={() => { reset(); setShowFetch(true); }} />
        )}
      </div>
    </div>
  );
}
