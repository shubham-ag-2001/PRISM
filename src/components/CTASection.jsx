import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './CTASection.css';

const SCORE_RANGES = [
  { range: '750–850', label: 'Exceptional', color: '#00d68f', pct: 28 },
  { range: '700–749', label: 'Very Good', color: '#00b4d8', pct: 22 },
  { range: '650–699', label: 'Good', color: '#7c3aed', pct: 20 },
  { range: '600–649', label: 'Fair', color: '#f59e0b', pct: 16 },
  { range: 'Below 600', label: 'Needs Work', color: '#ef4444', pct: 14 },
];

function ScoreDistribution() {
  return (
    <div className="score-distribution" aria-label="Credit score distribution among users">
      <h4 className="score-distribution__title">Where do our users stand?</h4>
      <div className="score-distribution__bars">
        {SCORE_RANGES.map((item) => (
          <div key={item.range} className="score-bar">
            <div className="score-bar__meta">
              <span className="score-bar__range" style={{ color: item.color }}>{item.range}</span>
              <span className="score-bar__label">{item.label}</span>
              <span className="score-bar__pct">{item.pct}%</span>
            </div>
            <div className="score-bar__track">
              <div
                className="score-bar__fill"
                style={{ width: `${item.pct}%`, background: item.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CTASection() {
  const sectionRef = useScrollReveal();
  const [email, setEmail] = useState('');
  const [pan, setPan] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const validatePAN = (value) => /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!validatePAN(pan.toUpperCase())) {
      setError('Please enter a valid PAN (e.g. ABCDE1234F).');
      return;
    }

    // In a real app, call your API here
    setSubmitted(true);
  };

  return (
    <section id="cta" className="section cta-section" ref={sectionRef}>
      {/* Glow effect */}
      <div className="cta-section__glow" aria-hidden="true" />
      <div className="cta-section__glow cta-section__glow--2" aria-hidden="true" />

      <div className="container cta-section__inner">
        {/* Left: form */}
        <div className="cta-section__form-side reveal">
          <span className="section-label">Get started for free</span>
          <h2 className="cta-section__title">
            Check your <span className="gradient-text">credit score</span> now
          </h2>
          <p className="cta-section__subtitle">
            Join 2 million+ Indians who know their score. Free, instant, and
            zero impact on your credit.
          </p>

          {!submitted ? (
            <form
              className="cta-form glass-card"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Credit score check form"
            >
              <div className="cta-form__field">
                <label htmlFor="cta-email" className="cta-form__label">
                  Email Address
                </label>
                <input
                  id="cta-email"
                  type="email"
                  className="cta-form__input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
              <div className="cta-form__field">
                <label htmlFor="cta-pan" className="cta-form__label">
                  PAN Number
                </label>
                <input
                  id="cta-pan"
                  type="text"
                  className="cta-form__input"
                  placeholder="ABCDE1234F"
                  value={pan}
                  onChange={(e) => setPan(e.target.value.toUpperCase())}
                  maxLength={10}
                  required
                  autoComplete="off"
                  aria-describedby="cta-pan-hint"
                />
                <span id="cta-pan-hint" className="cta-form__hint">
                  Used solely to query credit bureaus. Never stored.
                </span>
              </div>

              {error && (
                <div className="cta-form__error" role="alert">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="6" stroke="#ef4444" strokeWidth="1.3"/>
                    <path d="M7 4v4M7 9.5v.5" stroke="#ef4444" strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                  {error}
                </div>
              )}

              <button id="cta-submit-btn" type="submit" className="btn-primary cta-form__submit">
                <span>Get My Free Credit Score</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              <p className="cta-form__legal">
                By submitting, you agree to our{' '}
                <a href="#" className="cta-form__link">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="cta-form__link">Privacy Policy</a>.
                We use RBI-compliant data practices.
              </p>
            </form>
          ) : (
            <div className="cta-success glass-card" role="status" aria-live="polite">
              <div className="cta-success__icon" aria-hidden="true">✅</div>
              <h3 className="cta-success__title">You are on the list!</h3>
              <p className="cta-success__text">
                We are fetching your credit score from all 4 bureaus. Check your
                email in the next 2 minutes.
              </p>
              <div className="cta-success__steps">
                {['Identity verified', 'Querying CIBIL & Experian', 'Generating report'].map((s, i) => (
                  <div key={s} className="cta-success__step">
                    <span className="cta-success__step-dot" style={{ animationDelay: `${i * 0.4}s` }} />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Trust row */}
          <div className="cta-trust-row">
            {[
              { icon: '🔒', text: 'SSL Secured' },
              { icon: '🏛️', text: 'RBI Compliant' },
              { icon: '🆓', text: 'Free Forever' },
              { icon: '⚡', text: 'Instant Results' },
            ].map((item) => (
              <div key={item.text} className="cta-trust-item">
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Score distribution */}
        <div className="cta-section__visual-side reveal reveal-delay-2">
          <div className="cta-visual-card glass-card">
            <ScoreDistribution />
          </div>

          {/* FAQ mini accordion */}
          <div className="cta-faq glass-card">
            <h4 className="cta-faq__title">Quick FAQs</h4>
            {[
              {
                q: 'Does checking hurt my score?',
                a: 'Never. PRISM uses a soft inquiry — completely invisible to lenders and zero impact on your score.',
              },
              {
                q: 'Is my PAN data safe?',
                a: 'We use point-to-point encryption and never store your PAN after the bureau query completes.',
              },
              {
                q: 'How often is the score updated?',
                a: 'Bureaus refresh your score every 30–45 days. You can re-fetch anytime for free.',
              },
            ].map((item, i) => (
              <FAQItem key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button
        className="faq-item__question"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{question}</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className={`faq-item__chevron ${open ? 'faq-item__chevron--open' : ''}`}
          aria-hidden="true"
        >
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {open && <p className="faq-item__answer">{answer}</p>}
    </div>
  );
}
