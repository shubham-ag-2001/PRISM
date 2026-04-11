import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { ROUTES } from '../../../constants/routes';

const PARTICLES = Array.from({ length: 28 }, (_, i) => i);

export default function HeroSection() {
  const heroRef = useRef(null);

  // Subtle parallax on mouse move
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = (e) => {
      const { left, top, width, height } = hero.getBoundingClientRect();
      const x = ((e.clientX - left) / width  - 0.5) * 18;
      const y = ((e.clientY - top)  / height - 0.5) * 18;
      hero.querySelectorAll('.lp-orb').forEach((el, i) => {
        const factor = (i + 1) * 0.4;
        el.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    };
    hero.addEventListener('mousemove', onMove);
    return () => hero.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section id="home" className="lp-hero" ref={heroRef} aria-label="Hero">
      {/* Decorative background */}
      <div className="lp-grid-bg" aria-hidden="true" />
      <div className="lp-orb lp-orb--1" aria-hidden="true" />
      <div className="lp-orb lp-orb--2" aria-hidden="true" />
      <div className="lp-orb lp-orb--3" aria-hidden="true" />

      {/* Particles */}
      <div className="lp-particles" aria-hidden="true">
        {PARTICLES.map((i) => (
          <span
            key={i}
            className="lp-particle"
            style={{
              left:              `${Math.random() * 100}%`,
              animationDuration: `${14 + Math.random() * 22}s`,
              animationDelay:    `${Math.random() * 20}s`,
              '--drift':         `${(Math.random() - 0.5) * 160}px`,
              width:             `${1 + Math.random() * 1.5}px`,
              height:            `${1 + Math.random() * 1.5}px`,
            }}
          />
        ))}
      </div>

      <div className="container lp-hero__inner">
        {/* Text side */}
        <div className="lp-hero__content">
          <div className="lp-hero__eyebrow">
            <span className="section-label">Introducing PRISM</span>
            <span className="badge badge--emerald">
              <span className="live-dot" aria-hidden="true" />
              Built for Gig India
            </span>
          </div>

          <h1 className="lp-hero__title">
            Your Credit Score,<br />
            <span className="gradient-text">Even Without</span><br />
            a Credit History
          </h1>

          <p className="lp-hero__subtitle">
            <strong>PRISM</strong> — Predictive Risk Index for Solvency Metrics — is the
            first credit intelligence system built specifically for India's 80 million
            gig workers. Know your score. Unlock loans. Build your financial future.
          </p>

          {/* Trust signals */}
          <div className="lp-hero__trust">
            {[
              { icon: '⚡', text: 'Score in 30 seconds' },
              { icon: '🔒', text: 'Bank-grade security' },
              { icon: '🆓', text: 'Always free' },
            ].map(({ icon, text }) => (
              <div className="lp-trust-item" key={text}>
                <span aria-hidden="true">{icon}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className="lp-hero__ctas">
            <Link to={`${ROUTES.AUTH}?mode=register`} id="hero-check-score" className="btn btn--primary btn--lg">
              <span>Check My PRISM Score</span>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <a href="#what-is-prism" id="hero-learn-more" className="btn btn--secondary btn--lg"
              onClick={(e) => { e.preventDefault(); document.querySelector('#what-is-prism')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Learn More
            </a>
          </div>

          {/* Social proof */}
          <div className="lp-hero__proof">
            <div className="lp-hero__avatars" aria-hidden="true">
              {['#00d68f','#00b4d8','#7c3aed','#f59e0b','#ef4444'].map((c, i) => (
                <div key={i} className="lp-avatar" style={{ background: c }}>
                  {['🧑','👩','👨','🧕','👦'][i]}
                </div>
              ))}
            </div>
            <p className="lp-hero__proof-text">
              <strong>1.2M+ gig workers</strong> already scored this month
            </p>
          </div>
        </div>

        {/* Visual side — PRISM Score showcase card */}
        <div className="lp-hero__visual" aria-hidden="true">
          <div className="lp-score-showcase glass-card">
            {/* Header */}
            <div className="lp-showcase__hdr">
              <div className="lp-showcase__live">
                <span className="live-dot" />
                <span>PRISM Score</span>
              </div>
              <span className="badge badge--emerald">Live Demo</span>
            </div>

            {/* Central score + ring */}
            <div className="lp-showcase__score-ring">
              <svg viewBox="0 0 200 120" className="lp-gauge-svg">
                <defs>
                  <linearGradient id="gauge-fill" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%"   stopColor="#ef4444" />
                    <stop offset="40%"  stopColor="#f59e0b" />
                    <stop offset="70%"  stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#00d68f" />
                  </linearGradient>
                </defs>
                {/* Track */}
                <path d="M 20 110 A 80 80 0 0 1 180 110" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" strokeLinecap="round"/>
                {/* Fill — ~75% of arc = 782 score */}
                <path d="M 20 110 A 80 80 0 0 1 180 110" fill="none" stroke="url(#gauge-fill)" strokeWidth="12" strokeLinecap="round"
                  strokeDasharray="252" strokeDashoffset="20"
                  style={{ filter: 'drop-shadow(0 0 8px rgba(0,214,143,0.5))' }}
                />
              </svg>
              <div className="lp-showcase__score-text">
                <span className="lp-showcase__score-num gradient-text">782</span>
                <span className="lp-showcase__score-lbl">Very Good</span>
              </div>
            </div>

            {/* Dimension mini-bars */}
            <div className="lp-showcase__dims">
              {[
                { label: 'Income',   score: 810, color: '#00d68f' },
                { label: 'Activity', score: 774, color: '#00b4d8' },
                { label: 'Spending', score: 748, color: '#7c3aed' },
                { label: 'Social',   score: 792, color: '#f59e0b' },
              ].map((d) => (
                <div key={d.label} className="lp-dim-row">
                  <span className="lp-dim-label">{d.label}</span>
                  <div className="lp-dim-bar-track">
                    <div className="lp-dim-bar-fill" style={{ width: `${((d.score - 300) / 550) * 100}%`, background: d.color }} />
                  </div>
                  <span className="lp-dim-score" style={{ color: d.color }}>{d.score}</span>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="lp-showcase__ftr">
              <span className="lp-showcase__ftr-text">Fetched in 8.2s • 4 dimensions analysed</span>
            </div>
          </div>

          {/* Floating chips */}
          <div className="lp-float-chip lp-float-chip--1">
            <span className="lp-float-chip__icon">🎉</span>
            <span>Loan Pre-Approved <strong>₹8L</strong></span>
          </div>
          <div className="lp-float-chip lp-float-chip--2">
            <span className="lp-float-chip__icon">📈</span>
            <span>Score up <strong>+54 pts</strong></span>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="lp-scroll-hint" aria-hidden="true">
        <div className="lp-scroll-mouse"><div className="lp-scroll-wheel" /></div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
