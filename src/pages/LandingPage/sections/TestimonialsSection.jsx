import { useState } from 'react';
import { useScrollReveal } from '../../../hooks/useScrollReveal';

const TESTIMONIALS = [
  { id: 't1', name: 'Ramesh K.', role: 'Swiggy Delivery Partner, Bengaluru', initials: 'RK', color: '#00d68f', score: 764, delta: '+68', quote: 'I had zero CIBIL score because I never took a loan. PRISM looked at my 3 years of consistent Swiggy earnings and gave me a 764. Got a ₹3L business loan the next week.' },
  { id: 't2', name: 'Priya S.', role: 'Freelance Designer, Mumbai', initials: 'PS', color: '#00b4d8', score: 801, delta: '+93', quote: 'As a freelancer I was invisible to banks. PRISM changed everything. My spending and activity score pushed me into the Very Good band. HDFC approved my home loan.' },
  { id: 't3', name: 'Vikram N.', role: 'Uber Driver, Pune', initials: 'VN', color: '#7c3aed', score: 718, delta: '+52', quote: 'The recommendations told me to diversify to Ola and Porter too. Did it for 3 months, score jumped 52 points. Banks actually call me now!' },
  { id: 't4', name: 'Anjali M.', role: 'Urban Company Beautician, Delhi', initials: 'AM', color: '#f59e0b', score: 745, delta: '+71', quote: 'PRISM explained exactly why my score was lower — my Spending dimension. Stopped impulse purchases. Score improved in 2 months. Amazing product.' },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const ref = useScrollReveal();
  const t = TESTIMONIALS[active];

  return (
    <section id="testimonials" className="section lp-testimonials" ref={ref}>
      <div className="container">
        <div className="lp-testimonials__header text-center">
          <span className="section-label reveal">Real Gig Workers</span>
          <h2 className="section-title reveal reveal-delay-1">
            Their score changed. <span className="gradient-text">Their life changed.</span>
          </h2>
        </div>

        <div className="lp-testimonials__layout reveal reveal-delay-1">
          {/* Featured */}
          <div className="lp-testimonial-featured glass-card">
            <div className="lp-quote-mark" aria-hidden="true">"</div>
            <blockquote className="lp-testimonial-featured__quote">{t.quote}</blockquote>
            <div className="lp-testimonial-featured__author">
              <div className="lp-testimonial-featured__avatar" style={{ background: t.color }}>{t.initials}</div>
              <div className="lp-testimonial-featured__meta">
                <div className="lp-testimonial-featured__name">{t.name}</div>
                <div className="lp-testimonial-featured__role">{t.role}</div>
                <div style={{ display:'flex', gap:'0.4rem', marginTop:'0.25rem' }}>
                  {[...Array(5)].map((_,i) => <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#f59e0b"><polygon points="6,1 7.5,4.5 11,4.5 8.5,7 9.5,11 6,9 2.5,11 3.5,7 1,4.5 4.5,4.5"/></svg>)}
                </div>
              </div>
              <div className="lp-testimonial-featured__score-badge">
                <div style={{ color: t.color, fontSize: '1.6rem', fontWeight: 900, lineHeight: 1 }}>{t.score}</div>
                <div style={{ color: 'var(--clr-emerald)', fontSize: '0.8rem', fontWeight: 700 }}>{t.delta} pts</div>
                <div style={{ color: 'var(--clr-text-muted)', fontSize: '0.68rem' }}>PRISM score</div>
              </div>
            </div>

            {/* Dots */}
            <div className="lp-testimonial-nav">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  className={`lp-dot ${i === active ? 'lp-dot--active' : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Side cards */}
          <div className="lp-testimonials__side">
            {TESTIMONIALS.filter((_, i) => i !== active).map((item) => (
              <button
                key={item.id}
                className="lp-testimonial-mini glass-card"
                onClick={() => setActive(TESTIMONIALS.indexOf(item))}
              >
                <div className="lp-testimonial-mini__hdr">
                  <div className="lp-testimonial-mini__avatar" style={{ background: item.color }}>{item.initials}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--clr-text-primary)' }}>{item.name}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--clr-text-muted)' }}>{item.role}</div>
                  </div>
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--clr-text-secondary)', lineHeight: 1.6 }}>
                  {item.quote.slice(0, 80)}…
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
