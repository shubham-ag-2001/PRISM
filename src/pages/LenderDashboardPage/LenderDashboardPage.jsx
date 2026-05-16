import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants/routes';
import { lookupGigWorkerScore } from '../../services/prismService';
import Spinner from '../../components/ui/Spinner';
import '../../styles/pages/LenderDashboard.css';

// ─────────────────────────────────────────────────────────────
// Score band colour map
// ─────────────────────────────────────────────────────────────
const BAND_CONFIG = {
  EXCEPTIONAL: { label: 'Exceptional', color: '#00d68f', bg: 'rgba(0,214,143,0.10)', range: '850–900' },
  VERY_GOOD:   { label: 'Very Good',   color: '#00b4d8', bg: 'rgba(0,180,216,0.10)', range: '750–849' },
  GOOD:        { label: 'Good',        color: '#7c3aed', bg: 'rgba(124,58,237,0.10)', range: '650–749' },
  FAIR:        { label: 'Fair',        color: '#f59e0b', bg: 'rgba(245,158,11,0.10)', range: '550–649' },
  POOR:        { label: 'Poor',        color: '#f97316', bg: 'rgba(249,115,22,0.10)', range: '450–549' },
  VERY_POOR:   { label: 'Very Poor',   color: '#ef4444', bg: 'rgba(239,68,68,0.10)', range: '300–449' },
};

function getBandConfig(band) {
  return BAND_CONFIG[band] ?? { label: band, color: '#8b9cc8', bg: 'rgba(139,156,200,0.10)', range: '—' };
}

function fmt(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

// ─────────────────────────────────────────────────────────────
// Score Gauge (half-donut SVG)
// ─────────────────────────────────────────────────────────────
function ScoreGauge({ score, band }) {
  const cfg = getBandConfig(band);
  const MIN = 300; const MAX = 900;
  const pct = Math.max(0, Math.min(1, (score - MIN) / (MAX - MIN)));
  const R = 80; const STROKE = 14;
  const cx = 100; const cy = 95;
  // half-circle arc from 180° → 0° (left to right)
  const circumference = Math.PI * R; // half circle
  const dashOffset = circumference * (1 - pct);

  return (
    <div className="ld-gauge">
      <svg viewBox="0 0 200 110" className="ld-gauge__svg">
        {/* Track */}
        <path
          d={`M ${cx - R},${cy} A ${R},${R} 0 0,1 ${cx + R},${cy}`}
          fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={STROKE} strokeLinecap="round"
        />
        {/* Fill */}
        <path
          d={`M ${cx - R},${cy} A ${R},${R} 0 0,1 ${cx + R},${cy}`}
          fill="none" stroke={cfg.color} strokeWidth={STROKE} strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ filter: `drop-shadow(0 0 8px ${cfg.color})`, transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16,1,0.3,1)' }}
        />
      </svg>
      <div className="ld-gauge__center">
        <span className="ld-gauge__score" style={{ color: cfg.color }}>{score}</span>
        <span className="ld-gauge__band" style={{ color: cfg.color }}>{cfg.label}</span>
        <span className="ld-gauge__range">{cfg.range}</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Score Result Card
// ─────────────────────────────────────────────────────────────
function ScoreResult({ data, phone }) {
  const cfg = getBandConfig(data.scoreBand);

  return (
    <div className="ld-result" style={{ animation: 'ld-fade-up 0.4s ease-out' }}>
      {/* Header */}
      <div className="ld-result__header glass-card">
        <div className="ld-result__gauge-col">
          <ScoreGauge score={data.prismScore} band={data.scoreBand} />
        </div>

        <div className="ld-result__info-col">
          <div className="ld-result__phone">
            <span className="ld-result__phone-icon">📱</span>
            <span>+91 {phone}</span>
          </div>
          <div className="ld-result__score-large" style={{ color: cfg.color }}>
            {data.prismScore}
          </div>
          <span
            className="ld-result__band-badge"
            style={{ background: cfg.bg, color: cfg.color, borderColor: `${cfg.color}33` }}
          >
            {cfg.label}
          </span>
          <p className="ld-result__range-hint">PRISM range {cfg.range}</p>

          {data.status && (
            <div className="ld-result__status">
              <span className={`ld-status-dot ${data.status === 'COMPLETE' ? 'ld-status-dot--ok' : 'ld-status-dot--warn'}`} />
              {data.status}
            </div>
          )}
        </div>
      </div>

      {/* Meta row */}
      <div className="ld-meta-grid">
        {[
          { label: 'Computed At',     value: fmt(data.computedAt) },
          { label: 'Expires At',      value: fmt(data.expiresAt) },
          { label: 'Rule Set',        value: data.ruleSetVersion ?? '—' },
          { label: 'Cached Result',   value: data.isCached ? 'Yes' : 'No' },
          { label: 'Snapshot ID',     value: data.snapshotId ? data.snapshotId.slice(0, 8) + '…' : '—' },
        ].map(({ label, value }) => (
          <div key={label} className="ld-meta-card glass-card">
            <span className="ld-meta-card__label">{label}</span>
            <span className="ld-meta-card__value">{value}</span>
          </div>
        ))}
      </div>

      {/* Alerts */}
      {data.alerts && data.alerts.length > 0 && (
        <div className="ld-alerts glass-card">
          <div className="ld-alerts__title">
            <span>⚠️</span> Alerts ({data.alerts.length})
          </div>
          <ul className="ld-alerts__list">
            {data.alerts.map((a, i) => (
              <li key={i} className="ld-alerts__item">{typeof a === 'string' ? a : JSON.stringify(a)}</li>
            ))}
          </ul>
        </div>
      )}

      {data.killSwitchesTriggered && data.killSwitchesTriggered.length > 0 && (
        <div className="ld-alerts glass-card ld-alerts--kill">
          <div className="ld-alerts__title">
            <span>🚫</span> Kill Switches Triggered
          </div>
          <ul className="ld-alerts__list">
            {data.killSwitchesTriggered.map((k, i) => (
              <li key={i} className="ld-alerts__item">{typeof k === 'string' ? k : JSON.stringify(k)}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Dimension breakdown (if present) */}
      {data.dimensionBreakdown && (
        <div className="ld-dims">
          <h3 className="ld-dims__title">Dimension Breakdown</h3>
          <div className="ld-dims__grid">
            {Object.entries(data.dimensionBreakdown).map(([key, val]) => (
              <div key={key} className="ld-dim-card glass-card">
                <div className="ld-dim-card__label">{key}</div>
                <div className="ld-dim-card__score">{val}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Error state
// ─────────────────────────────────────────────────────────────
function ErrorState({ error, onRetry }) {
  const notFound = error?.status === 404;
  const forbidden = error?.status === 403;

  return (
    <div className="ld-error glass-card">
      <div className="ld-error__icon">{forbidden ? '🔒' : notFound ? '🔍' : '⚠️'}</div>
      <h3 className="ld-error__title">
        {forbidden ? 'Access Denied' : notFound ? 'Not Found' : 'Something went wrong'}
      </h3>
      <p className="ld-error__msg">{error?.message ?? 'An unexpected error occurred.'}</p>
      <button className="btn btn--outline btn--sm" onClick={onRetry}>Try again</button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Main Lender Dashboard Page
// ─────────────────────────────────────────────────────────────
export default function LenderDashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [phone, setPhone] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleLogout = () => {
    logout();
    navigate(ROUTES.AUTH, { replace: true });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      setError({ message: 'Please enter a valid 10-digit mobile number.' });
      return;
    }
    setLoading(true);
    setResult(null);
    setError(null);
    setSearched(true);
    try {
      const data = await lookupGigWorkerScore(cleaned);
      setResult({ data, phone: cleaned });
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ld-page">
      {/* Ambient bg */}
      <div className="ld-page__bg" />

      <div className="ld-page__container container">
        {/* ── Top Bar ── */}
        <div className="ld-topbar">
          <div className="ld-topbar__brand">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <polygon points="14,2 26,24 2,24" fill="url(#ld-prism)" />
              <polygon points="14,8 22,22 6,22" fill="rgba(5,11,24,0.7)" />
              <defs>
                <linearGradient id="ld-prism" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#00d68f" />
                  <stop offset="100%" stopColor="#00b4d8" />
                </linearGradient>
              </defs>
            </svg>
            <span className="ld-topbar__brand-name">PRISM</span>
            <span className="ld-topbar__pill">Lender Portal</span>
          </div>

          <div className="ld-topbar__right">
            <span className="ld-topbar__user">
              <span className="ld-topbar__user-icon">🏦</span>
              +91 {user?.phone ?? '—'}
            </span>
            <button id="lender-logout-btn" className="btn btn--outline btn--sm" onClick={handleLogout}>
              Sign out
            </button>
          </div>
        </div>

        {/* ── Page Title ── */}
        <div className="ld-page__header">
          <div>
            <h1 className="ld-page__title">
              Score <span className="gradient-text">Lookup</span>
            </h1>
            <p className="ld-page__subtitle">
              Enter a borrower's mobile number to fetch their real-time PRISM credit score.
            </p>
          </div>
        </div>

        {/* ── Search Panel ── */}
        <div className="ld-search-panel glass-card">
          <form className="ld-search-form" onSubmit={handleSearch} noValidate>
            <div className="ld-search-form__field">
              <label htmlFor="lookup-phone" className="form-label">
                Borrower's Mobile Number
              </label>
              <div className="form-input-group">
                <span className="form-input-prefix">🇮🇳 +91</span>
                <input
                  id="lookup-phone"
                  type="tel"
                  className="form-input form-input--prefixed"
                  placeholder="e.g. 9000000001"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); setError(null); }}
                  maxLength={10}
                  autoComplete="off"
                />
              </div>
            </div>

            <button
              id="lookup-submit-btn"
              type="submit"
              className="btn btn--primary btn--lg ld-search-form__btn"
              disabled={loading}
            >
              {loading
                ? <><Spinner size="sm" color="#050b18" /><span>Fetching…</span></>
                : <><span>🔍</span><span>Look Up Score</span></>
              }
            </button>
          </form>

          {/* Quick test numbers */}
          <div className="ld-search-panel__hints">
            <span className="ld-search-panel__hints-label">Demo numbers:</span>
            {['9000000001','9000000002','9000000003','9000000004','9000000005','9000000006'].map((n) => (
              <button
                key={n}
                type="button"
                className="ld-hint-chip"
                onClick={() => setPhone(n)}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* ── Results ── */}
        <div className="ld-results">
          {loading && (
            <div className="ld-loading">
              <Spinner size="lg" />
              <p>Querying PRISM score engine…</p>
            </div>
          )}

          {!loading && error && (
            <ErrorState error={error} onRetry={() => { setError(null); setSearched(false); }} />
          )}

          {!loading && result && (
            <ScoreResult data={result.data} phone={result.phone} />
          )}

          {!loading && !error && !result && searched && (
            <div className="ld-empty">
              <div className="ld-empty__icon">📭</div>
              <p>No result returned.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
