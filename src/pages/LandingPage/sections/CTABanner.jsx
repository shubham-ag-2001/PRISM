import { Link } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';

export default function CTABanner() {
  return (
    <section id="cta" className="section lp-cta">
      <div className="lp-cta__glow lp-cta__glow--1" aria-hidden="true" />
      <div className="lp-cta__glow lp-cta__glow--2" aria-hidden="true" />
      <div className="container lp-cta__inner">
        <div className="lp-cta__badge">
          <span className="section-label">Start Today — It's Free</span>
        </div>
        <h2 className="lp-cta__title">
          Your gig work deserves<br />
          <span className="gradient-text">financial recognition</span>
        </h2>
        <p className="lp-cta__subtitle">
          Join 1.2 million gig workers who finally have a credit identity.
          Zero cost. Zero credit impact. Results in 30 seconds.
        </p>
        <div className="lp-cta__actions">
          <Link to={`${ROUTES.AUTH}?mode=register`} id="cta-register-btn" className="btn btn--primary btn--lg">
            <span>Get My PRISM Score Free</span>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <Link to={ROUTES.AUTH} id="cta-login-btn" className="btn btn--secondary btn--lg">
            Already have an account? Sign in
          </Link>
        </div>
        <div className="lp-cta__trust">
          {['🔒 Aadhaar-verified', '🏛 RBI-aligned', '🚫 No loan history needed', '⚡ Results in 30s'].map((t) => (
            <span key={t} className="lp-cta__trust-item">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
