import { useScrollReveal } from '../../../hooks/useScrollReveal';

const STEPS = [
  {
    step:      '01',
    icon:      '📱',
    title:     'Create your account',
    desc:      'Sign up with just your email address and mobile number. No credit card, no document upload at this stage.',
    highlight: '~30 seconds',
  },
  {
    step:      '02',
    icon:      '🪪',
    title:     'Enter KYC details',
    desc:      'Provide your PAN number and Aadhaar number. These are used solely to query your financial footprint — never stored.',
    highlight: 'Fully encrypted',
  },
  {
    step:      '03',
    icon:      '⚡',
    title:     'Fetch your PRISM score',
    desc:      'Our engine analyses 7 dimensions of your financial behaviour and returns a composite 300–850 score instantly.',
    highlight: '< 30 seconds',
  },
  {
    step:      '04',
    icon:      '🎯',
    title:     'Get your action plan',
    desc:      'See which dimension is holding you back, what lenders are available for your score tier, and exactly what steps to take.',
    highlight: 'Personalised',
  },
];

export default function HowItWorks() {
  const ref = useScrollReveal();

  return (
    <section id="how-it-works" className="section lp-how" ref={ref}>
      <div className="container">
        <div className="lp-how__header text-center">
          <span className="section-label reveal">Simple Process</span>
          <h2 className="section-title reveal reveal-delay-1">
            From zero to your <span className="gradient-text">PRISM Score</span> in 4 steps
          </h2>
          <p className="section-subtitle reveal reveal-delay-2" style={{ margin: '0 auto' }}>
            No branch visit. No paperwork. No credit history required.
          </p>
        </div>

        <div className="lp-how__steps">
          {STEPS.map((step, i) => (
            <div key={step.step} className="lp-how__step-wrap">
              <article className={`lp-step glass-card glass-card--hover reveal reveal-delay-${i + 1}`}>
                <div className="lp-step__number" aria-hidden="true">{step.step}</div>
                <div className="lp-step__icon" aria-hidden="true">{step.icon}</div>
                <h3 className="lp-step__title">{step.title}</h3>
                <p className="lp-step__desc">{step.desc}</p>
                <div className="lp-step__badge">
                  <span className="badge badge--emerald">{step.highlight}</span>
                </div>
              </article>
              {i < STEPS.length - 1 && (
                <div className="lp-step-arrow" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M14 7l5 5-5 5" stroke="var(--clr-emerald)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
