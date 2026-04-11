import { useScrollReveal } from '../../../hooks/useScrollReveal';

export default function WhatIsPrism() {
  const ref = useScrollReveal();

  return (
    <section id="what-is-prism" className="section lp-what" ref={ref}>
      <div className="container lp-what__inner">
        {/* Left: explainer */}
        <div className="lp-what__content">
          <span className="section-label reveal">What is PRISM?</span>
          <h2 className="section-title reveal reveal-delay-1">
            Credit for India's<br />
            <span className="gradient-text">Invisible Workforce</span>
          </h2>
          <div className="gradient-divider reveal reveal-delay-2" />
          <p className="reveal reveal-delay-2" style={{ color: 'var(--clr-text-secondary)', lineHeight: 1.8 }}>
            Over <strong style={{ color: 'var(--clr-text-primary)' }}>80 million Indians</strong> earn through gig economy
            platforms — Ola, Swiggy, Urban Company, Upwork — yet remain invisible to traditional
            credit bureaus like CIBIL because they have no loan repayment history.
          </p>
          <p className="reveal reveal-delay-3" style={{ color: 'var(--clr-text-secondary)', lineHeight: 1.8 }}>
            PRISM solves this by computing a <strong style={{ color: 'var(--clr-text-primary)' }}>300–850 credit score</strong> from
            7 alternative financial dimensions — income patterns, gig activity, spending behaviour, and more.
            It is not a replacement for CIBIL; it is the credential that gets you there.
          </p>

          <div className="lp-what__pills reveal reveal-delay-4">
            {['Complements CIBIL', 'RBI-aligned', 'Aadhaar-verified', 'No loan history needed'].map((t) => (
              <span key={t} className="badge badge--emerald">{t}</span>
            ))}
          </div>
        </div>

        {/* Right: comparison card */}
        <div className="lp-what__compare-card glass-card reveal reveal-delay-2">
          <div className="lp-compare-header">
            <h3 className="lp-compare-title">PRISM vs CIBIL</h3>
          </div>
          <table className="lp-compare-table" aria-label="PRISM vs CIBIL comparison">
            <thead>
              <tr>
                <th>Feature</th>
                <th className="lp-compare-th--prism">PRISM</th>
                <th>CIBIL</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Target audience',    'Gig workers',          'Salaried / loan holders'],
                ['Data source',        'Gig platforms + UPI',  'Banks & lenders'],
                ['Loan history needed','No',                   'Yes'],
                ['Score range',        '300 – 850',            '300 – 900'],
                ['Refresh frequency',  '30 days',              '45 days'],
                ['Free to check',      'Yes',                  'Yes (1/yr)'],
              ].map(([feat, prism, cibil]) => (
                <tr key={feat}>
                  <td className="lp-compare-feat">{feat}</td>
                  <td className="lp-compare-prism">{prism}</td>
                  <td className="lp-compare-cibil">{cibil}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
