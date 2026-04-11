import { useScrollReveal } from '../hooks/useScrollReveal';
import './HowItWorks.css';

const STEPS = [
  {
    id: 'step-verify',
    step: '01',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M10 16l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Verify Your Identity',
    description:
      'Enter your PAN number and mobile number. We use OTP-based authentication to confirm your identity securely.',
    time: '~15 seconds',
    highlight: 'No password stored',
  },
  {
    id: 'step-fetch',
    step: '02',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 4v8M16 4l-3 3M16 4l3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="16" cy="20" r="8" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M12 20l2.5 2.5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'We Fetch Your Score',
    description:
      'PRISM queries all 4 bureaus simultaneously via encrypted API calls. Your data flies through TLS 1.3 tunnels.',
    time: '~8 seconds',
    highlight: 'Zero credit impact',
  },
  {
    id: 'step-insights',
    step: '03',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M4 24l7-7 5 5 12-14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="11" cy="11" r="4" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
    title: 'Get Your Full Report',
    description:
      'View your score breakdown, factor analysis, bureau-wise comparison, and personalized action plan. Free, forever.',
    time: 'Instant',
    highlight: 'AI-powered recommendations',
  },
];

function StepConnector() {
  return (
    <div className="step-connector" aria-hidden="true">
      <div className="step-connector__line">
        <div className="step-connector__dot step-connector__dot--1" />
        <div className="step-connector__dot step-connector__dot--2" />
        <div className="step-connector__dot step-connector__dot--3" />
      </div>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="step-connector__arrow">
        <path d="M4 8h8M9 5l3 3-3 3" stroke="#00d68f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

export default function HowItWorks() {
  const sectionRef = useScrollReveal();

  return (
    <section id="how-it-works" className="section how-it-works" ref={sectionRef}>
      {/* Background decoration */}
      <div className="how-it-works__bg-orb" aria-hidden="true" />

      <div className="container">
        <div className="how-it-works__header">
          <span className="section-label reveal">Simple &amp; Transparent</span>
          <h2 className="section-title reveal reveal-delay-1">
            From zero to your score in <span>3 simple steps</span>
          </h2>
          <p className="section-subtitle reveal reveal-delay-2">
            No credit card. No app download. No wait — just your score in seconds.
          </p>
        </div>

        <div className="how-it-works__steps">
          {STEPS.map((step, index) => (
            <div key={step.id} className="how-it-works__step-wrapper">
              <article
                id={step.id}
                className={`how-step glass-card reveal reveal-delay-${index + 1}`}
              >
                {/* Step Number */}
                <div className="how-step__number" aria-label={`Step ${step.step}`}>
                  {step.step}
                </div>

                {/* Icon */}
                <div className="how-step__icon" aria-hidden="true">
                  {step.icon}
                </div>

                <h3 className="how-step__title">{step.title}</h3>
                <p className="how-step__desc">{step.description}</p>

                <div className="how-step__meta">
                  <div className="how-step__time">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <circle cx="7" cy="7" r="6" stroke="#00d68f" strokeWidth="1.3"/>
                      <path d="M7 4v3l2 2" stroke="#00d68f" strokeWidth="1.3" strokeLinecap="round"/>
                    </svg>
                    <span>{step.time}</span>
                  </div>
                  <span className="badge badge-success">{step.highlight}</span>
                </div>
              </article>

              {/* Connector between steps */}
              {index < STEPS.length - 1 && <StepConnector />}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="how-it-works__cta-row reveal">
          <div className="how-it-works__cta-card glass-card">
            <div className="how-it-works__cta-content">
              <div className="how-it-works__cta-icon" aria-hidden="true">⚡</div>
              <div>
                <h3>Ready to see your score?</h3>
                <p>Takes less than 2 minutes. Free forever. No impact on your credit.</p>
              </div>
            </div>
            <a href="#cta" id="hiw-cta-btn" className="btn-primary">
              <span>Check My Credit Score</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
