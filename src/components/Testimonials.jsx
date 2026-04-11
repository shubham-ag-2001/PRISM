import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Testimonials.css';

const TESTIMONIALS = [
  {
    id: 'testimonial-1',
    name: 'Arjun Mehta',
    role: 'Software Engineer, Bengaluru',
    avatar: 'AM',
    avatarBg: '#00d68f',
    score: 814,
    scoreImprovement: '+68',
    rating: 5,
    quote:
      "PRISM showed me exactly why my score was stuck at 746. Three months later, it's 814. The actionable advice is what sets them apart — not just a number, but a roadmap.",
  },
  {
    id: 'testimonial-2',
    name: 'Priya Sharma',
    role: 'Startup Founder, Mumbai',
    avatar: 'PS',
    avatarBg: '#00b4d8',
    score: 792,
    scoreImprovement: '+52',
    rating: 5,
    quote:
      "I needed a home loan and had no idea where my credit stood. PRISM pulled all 4 bureaus in under 10 seconds. Got my loan approved at 7.9% — saved ₹3.2L over tenure!",
  },
  {
    id: 'testimonial-3',
    name: 'Rohan Gupta',
    role: 'CA, Delhi',
    avatar: 'RG',
    avatarBg: '#7c3aed',
    score: 835,
    scoreImprovement: '+91',
    rating: 5,
    quote:
      "As a CA, I recommend PRISM to all my clients. The data accuracy is unmatched, and the bureau comparison breaks down discrepancies my clients never knew existed.",
  },
  {
    id: 'testimonial-4',
    name: 'Sneha Kapoor',
    role: 'Doctor, Hyderabad',
    avatar: 'SK',
    avatarBg: '#f59e0b',
    score: 778,
    scoreImprovement: '+45',
    rating: 5,
    quote:
      "The alerts feature is a lifesaver. PRISM notified me when a fraudulent loan inquiry appeared on my report. Saved me from credit fraud before it could do real damage.",
  },
  {
    id: 'testimonial-5',
    name: 'Vikram Nair',
    role: 'Product Manager, Pune',
    avatar: 'VN',
    avatarBg: '#ef4444',
    score: 801,
    scoreImprovement: '+57',
    rating: 5,
    quote:
      "Clean, fast, and genuinely useful. Other apps just show you a number. PRISM tells you what you can actually do differently. The UX is top-notch for a fintech product.",
  },
];

function StarRating({ count }) {
  return (
    <div className="star-rating" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill={i < count ? '#f59e0b' : 'none'}
          stroke="#f59e0b"
          strokeWidth="1"
          aria-hidden="true"
        >
          <polygon points="7,1 8.8,5 13,5.4 10,8.3 10.9,12.5 7,10.3 3.1,12.5 4,8.3 1,5.4 5.2,5" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useScrollReveal();

  const next = () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  const active = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="section testimonials-section" ref={sectionRef}>
      <div className="testimonials-section__bg-orb" aria-hidden="true" />

      <div className="container">
        <div className="testimonials-section__header reveal">
          <span className="section-label">Real Stories</span>
          <h2 className="section-title reveal reveal-delay-1">
            Trusted by <span>2M+ Indians</span>
          </h2>
          <p className="section-subtitle reveal reveal-delay-2">
            From first-time credit checkers to seasoned finance professionals — see what people are saying.
          </p>
        </div>

        <div className="testimonials__layout reveal reveal-delay-1">
          {/* Main featured testimonial */}
          <div className="testimonial-featured glass-card">
            <div className="testimonial-featured__quote-mark" aria-hidden="true">"</div>

            <blockquote className="testimonial-featured__quote">
              {active.quote}
            </blockquote>

            <div className="testimonial-featured__author">
              <div
                className="testimonial-featured__avatar"
                style={{ background: active.avatarBg }}
                aria-hidden="true"
              >
                {active.avatar}
              </div>
              <div className="testimonial-featured__meta">
                <div className="testimonial-featured__name">{active.name}</div>
                <div className="testimonial-featured__role">{active.role}</div>
                <StarRating count={active.rating} />
              </div>
              <div className="testimonial-featured__score-badge">
                <div className="testimonial-featured__score-value" style={{ color: active.avatarBg }}>
                  {active.score}
                </div>
                <div className="testimonial-featured__score-improvement" style={{ color: '#00d68f' }}>
                  {active.scoreImprovement} pts
                </div>
                <div className="testimonial-featured__score-label">CIBIL score</div>
              </div>
            </div>

            {/* Navigation */}
            <div className="testimonial-featured__nav">
              <button
                id="testimonial-prev"
                className="testimonial-nav-btn"
                onClick={prev}
                aria-label="Previous testimonial"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <div className="testimonial-dots">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    className={`testimonial-dot ${i === activeIndex ? 'testimonial-dot--active' : ''}`}
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                id="testimonial-next"
                className="testimonial-nav-btn"
                onClick={next}
                aria-label="Next testimonial"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Side cards */}
          <div className="testimonials__side">
            {TESTIMONIALS.filter((_, i) => i !== activeIndex)
              .slice(0, 3)
              .map((t) => (
                <button
                  key={t.id}
                  id={t.id}
                  className="testimonial-mini glass-card"
                  onClick={() => setActiveIndex(TESTIMONIALS.indexOf(t))}
                  aria-label={`View testimonial from ${t.name}`}
                >
                  <div className="testimonial-mini__header">
                    <div
                      className="testimonial-mini__avatar"
                      style={{ background: t.avatarBg }}
                    >
                      {t.avatar}
                    </div>
                    <div>
                      <div className="testimonial-mini__name">{t.name}</div>
                      <StarRating count={t.rating} />
                    </div>
                  </div>
                  <p className="testimonial-mini__quote">{t.quote.slice(0, 80)}…</p>
                </button>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
