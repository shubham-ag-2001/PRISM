import { Link } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';

const FOOTER_LINKS = {
  Product:   ['Check My Score', 'Dimension Breakdown', 'Loan Recommendations', 'Score Improvement Plan'],
  Company:   ['About PRISM', 'Blog', 'Press', 'Careers'],
  Legal:     ['Privacy Policy', 'Terms of Service', 'Data Deletion', 'Cookie Policy'],
  Support:   ['Help Center', 'FAQs', 'WhatsApp Us', 'Contact'],
};

export default function LandingFooter() {
  return (
    <footer className="lp-footer" role="contentinfo">
      <div className="lp-footer__top-line" aria-hidden="true" />
      <div className="container lp-footer__inner">
        {/* Brand */}
        <div className="lp-footer__brand">
          <Link to={ROUTES.HOME} className="lp-footer__logo" aria-label="PRISM Home">
            <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
              <polygon points="14,2 26,24 2,24" fill="url(#footer-grad)" />
              <polygon points="14,8 22,22 6,22" fill="rgba(5,11,24,0.8)" />
              <defs>
                <linearGradient id="footer-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#00d68f" />
                  <stop offset="100%" stopColor="#00b4d8" />
                </linearGradient>
              </defs>
            </svg>
            <div>
              <div className="lp-footer__logo-name">PRISM</div>
              <div className="lp-footer__logo-sub">Predictive Risk Index for Solvency Metrics</div>
            </div>
          </Link>
          <p className="lp-footer__tagline">
            The first credit intelligence system built for India's 80 million gig workers.
            Know your score. Build your future.
          </p>
          <div className="lp-footer__badges">
            <span className="badge badge--emerald">ISO 27001</span>
            <span className="badge badge--cyan">RBI-Aligned</span>
          </div>
        </div>

        {/* Link groups */}
        {Object.entries(FOOTER_LINKS).map(([group, links]) => (
          <nav key={group} aria-label={`${group} links`}>
            <h3 className="lp-footer__col-title">{group}</h3>
            <ul className="lp-footer__col-links">
              {links.map((link) => (
                <li key={link}><a href="#" className="lp-footer__link">{link}</a></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="lp-footer__bottom">
        <div className="container lp-footer__bottom-inner">
          <p className="lp-footer__copy">© {new Date().getFullYear()} PRISM Financial Intelligence Pvt. Ltd. All rights reserved.</p>
          <p className="lp-footer__disclaimer">PRISM is not a credit bureau. Scores are for informational purposes. Credit decisions are made solely by lenders.</p>
        </div>
      </div>
    </footer>
  );
}
