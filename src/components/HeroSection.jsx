import { useEffect, useRef, useState } from 'react';
import { getScoreCategory, scoreToAngle } from '../utils/creditScore';
import './HeroSection.css';

const DEMO_SCORE = 782;
const PARTICLES_COUNT = 30;

/** Animated SVG gauge showing the credit score */
function ScoreGauge({ score = DEMO_SCORE }) {
  const [animatedAngle, setAnimatedAngle] = useState(0);
  const [animatedScore, setAnimatedScore] = useState(300);
  const { color, label } = getScoreCategory(score);
  const targetAngle = scoreToAngle(score);

  useEffect(() => {
    const duration = 2200;
    let start = null;

    const animate = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setAnimatedAngle(eased * targetAngle);
      setAnimatedScore(Math.floor(300 + (score - 300) * eased));

      if (progress < 1) requestAnimationFrame(animate);
    };

    const timeout = setTimeout(() => requestAnimationFrame(animate), 600);
    return () => clearTimeout(timeout);
  }, [score, targetAngle]);

  // SVG arc calculation
  const cx = 120, cy = 120, r = 90;
  const startAngle = 180; // left
  const toRad = (deg) => (deg * Math.PI) / 180;

  const describeArc = (angleEnd) => {
    const sRad = toRad(startAngle);
    const eRad = toRad(startAngle + angleEnd);
    const x1 = cx + r * Math.cos(sRad);
    const y1 = cy + r * Math.sin(sRad);
    const x2 = cx + r * Math.cos(eRad);
    const y2 = cy + r * Math.sin(eRad);
    const largeArc = angleEnd > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`;
  };

  // Needle tip position
  const needleAngle = startAngle + animatedAngle;
  const needleRad = toRad(needleAngle);
  const needleTipX = cx + (r - 10) * Math.cos(needleRad);
  const needleTipY = cy + (r - 10) * Math.sin(needleRad);

  return (
    <div className="score-gauge" role="img" aria-label={`Credit score: ${score} — ${label}`}>
      <svg viewBox="0 0 240 160" className="score-gauge__svg" aria-hidden="true">
        {/* Defs */}
        <defs>
          <linearGradient id="track-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e2d4a" />
            <stop offset="100%" stopColor="#1e2d4a" />
          </linearGradient>
          <linearGradient id="fill-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="60%" stopColor="#7c3aed" />
            <stop offset="80%" stopColor="#00b4d8" />
            <stop offset="100%" stopColor="#00d68f" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Track (full 180°) */}
        <path
          d={describeArc(180)}
          fill="none"
          stroke="url(#track-grad)"
          strokeWidth="14"
          strokeLinecap="round"
        />

        {/* Score arc */}
        {animatedAngle > 0 && (
          <path
            d={describeArc(animatedAngle)}
            fill="none"
            stroke="url(#fill-grad)"
            strokeWidth="14"
            strokeLinecap="round"
            filter="url(#glow)"
          />
        )}

        {/* Needle */}
        <line
          x1={cx}
          y1={cy}
          x2={needleTipX}
          y2={needleTipY}
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          filter="url(#glow)"
        />
        <circle cx={cx} cy={cy} r="6" fill={color} filter="url(#glow)" />
        <circle cx={cx} cy={cy} r="3" fill="#050b18" />

        {/* Score Labels */}
        <text x="18" y="136" fill="#4a5578" fontSize="9" fontFamily="Inter, sans-serif" fontWeight="500">300</text>
        <text x="198" y="136" fill="#4a5578" fontSize="9" fontFamily="Inter, sans-serif" fontWeight="500">900</text>
        <text x={cx} y={cx - 16} fill={color} fontSize="38" fontFamily="Inter, sans-serif" fontWeight="800" textAnchor="middle">{animatedScore}</text>
        <text x={cx} y={cx + 8} fill="#8b9cc8" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="500" textAnchor="middle">{label}</text>
      </svg>
    </div>
  );
}

/** Floating particle background */
function Particles() {
  return (
    <div className="particles" aria-hidden="true">
      {Array.from({ length: PARTICLES_COUNT }, (_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 20}s`,
            animationDuration: `${15 + Math.random() * 25}s`,
            '--drift': `${(Math.random() - 0.5) * 200}px`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            opacity: 0.2 + Math.random() * 0.4,
          }}
        />
      ))}
    </div>
  );
}

/** Floating UI card showing mock data */
function FloatingCard({ className, children }) {
  return (
    <div className={`hero-float-card glass-card ${className}`}>
      {children}
    </div>
  );
}

export default function HeroSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e) => {
      const { left, top, width, height } = hero.getBoundingClientRect();
      const x = ((e.clientX - left) / width - 0.5) * 20;
      const y = ((e.clientY - top) / height - 0.5) * 20;
      const orb = hero.querySelector('.hero__orb');
      if (orb) {
        orb.style.transform = `translate(${x}px, ${y}px)`;
      }
    };

    hero.addEventListener('mousemove', handleMouseMove);
    return () => hero.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef} aria-label="Hero section">
      {/* Background elements */}
      <Particles />
      <div className="hero__bg-grid" aria-hidden="true" />
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />
      <div className="hero__orb hero__orb--3" aria-hidden="true" />

      <div className="container hero__inner">
        {/* Left: Text Content */}
        <div className="hero__content">
          <div className="hero__badge-wrapper">
            <span className="section-label">
              <span>✦ Free Credit Score</span>
            </span>
            <span className="badge badge-success hero__new-badge">
              <span className="badge-dot" />
              No impact on credit
            </span>
          </div>

          <h1 className="hero__title">
            Know Your{' '}
            <span className="gradient-text">Credit Score</span>
            <br />
            In Under <span className="hero__title-highlight">30 Seconds</span>
          </h1>

          <p className="hero__subtitle">
            PRISM pulls your real-time credit score from all major bureaus —
            CIBIL, Experian, Equifax & CRIF — with zero impact on your score.
            Get personalized insights to unlock better rates.
          </p>

          {/* Trust Badges */}
          <div className="hero__trust-row">
            {[
              { icon: '🔒', text: '256-bit Encrypted' },
              { icon: '⚡', text: 'Instant Results' },
              { icon: '🆕', text: '100% Free Forever' },
            ].map((item) => (
              <div className="hero__trust-item" key={item.text}>
                <span className="hero__trust-icon">{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="hero__cta-row">
            <a href="#cta" id="hero-cta-primary" className="btn-primary hero__btn-primary">
              <span>Check Your Score Free</span>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <button
              id="hero-cta-watch"
              className="btn-secondary hero__btn-secondary"
              onClick={() => document.querySelector('#how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.3" />
                <polygon points="7.5,6 13,9 7.5,12" fill="currentColor" />
              </svg>
              <span>See How It Works</span>
            </button>
          </div>

          {/* Social proof */}
          <div className="hero__social-proof">
            <div className="hero__avatars" aria-hidden="true">
              {['#00d68f', '#00b4d8', '#7c3aed', '#f59e0b', '#ef4444'].map((c, i) => (
                <div key={i} className="hero__avatar" style={{ background: c, zIndex: 5 - i }}>
                  {String.fromCodePoint(0x1F464)}
                </div>
              ))}
            </div>
            <p className="hero__social-text">
              <strong>2M+</strong> Indians checked their score this month
            </p>
          </div>
        </div>

        {/* Right: Score Visualization */}
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__score-card glass-card">
            <div className="hero__score-header">
              <div className="hero__score-label">
                <div className="hero__score-dot" />
                <span>Live Credit Score</span>
              </div>
              <span className="badge badge-success">Updated Today</span>
            </div>
            <ScoreGauge score={DEMO_SCORE} />
            <div className="hero__score-footer">
              <div className="hero__score-bureau">
                <span className="hero__bureau-dot bureau-cibil" />
                <span>CIBIL</span>
              </div>
              <div className="hero__score-bureau">
                <span className="hero__bureau-dot bureau-experian" />
                <span>Experian</span>
              </div>
              <div className="hero__score-bureau">
                <span className="hero__bureau-dot bureau-equifax" />
                <span>Equifax</span>
              </div>
            </div>
          </div>

          {/* Floating mini cards */}
          <FloatingCard className="hero-float-card--score-up">
            <div className="float-card-inner">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 14l4-4 3 3 5-7" stroke="#00d68f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div>
                <div className="float-card-title">Score Improved</div>
                <div className="float-card-value gradient-text">+42 pts</div>
              </div>
            </div>
          </FloatingCard>

          <FloatingCard className="hero-float-card--loan-offer">
            <div className="float-card-inner">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 3v14M6 7h8M6 13h8" stroke="#00b4d8" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
              <div>
                <div className="float-card-title">Loan Pre-Approved</div>
                <div className="float-card-value" style={{ color: 'var(--clr-accent-cyan)' }}>₹15L @ 8.2%</div>
              </div>
            </div>
          </FloatingCard>

          <FloatingCard className="hero-float-card--bureau">
            <div className="float-card-inner float-card-inner--vertical">
              <div className="float-card-title">Bureau Coverage</div>
              <div className="float-card-bureaus">
                {[
                  { name: 'CIBIL', score: 782, clr: '#00d68f' },
                  { name: 'EXP', score: 779, clr: '#00b4d8' },
                  { name: 'EQ', score: 775, clr: '#7c3aed' },
                ].map((b) => (
                  <div key={b.name} className="mini-bureau">
                    <span style={{ color: b.clr, fontWeight: 700, fontSize: '0.7rem' }}>{b.name}</span>
                    <span style={{ color: b.clr, fontWeight: 800, fontSize: '0.85rem' }}>{b.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </FloatingCard>

          {/* Glow rings */}
          <div className="hero__glow-ring hero__glow-ring--1" />
          <div className="hero__glow-ring hero__glow-ring--2" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll-indicator" aria-hidden="true">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
