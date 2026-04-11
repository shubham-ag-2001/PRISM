import './Footer.css';

const FOOTER_LINKS = {
  Product: ['Credit Score', 'Full Report', 'Score Simulator', 'Bureau Comparison', 'Loan Eligibility'],
  Company: ['About PRISM', 'Blog', 'Press', 'Careers', 'Contact Us'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'RBI Compliance', 'Data Deletion'],
  Support: ['Help Center', 'FAQs', 'WhatsApp Support', 'Report a Bug', 'API Docs'],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__top-border" aria-hidden="true" />

      <div className="container footer__inner">
        {/* Brand Column */}
        <div className="footer__brand">
          <a href="#home" className="footer__logo" aria-label="PRISM home">
            <div className="footer__logo-icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                <polygon points="14,2 26,24 2,24" fill="url(#footer-prism-grad)" />
                <polygon points="14,8 22,22 6,22" fill="rgba(5,11,24,0.8)" />
                <defs>
                  <linearGradient id="footer-prism-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00d68f" />
                    <stop offset="100%" stopColor="#00b4d8" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="footer__logo-text">PRISM</span>
          </a>

          <p className="footer__tagline">
            Real-time credit score intelligence powered by all 4 major bureaus.
            Know your score, improve your life.
          </p>

          {/* Social Links */}
          <div className="footer__social" aria-label="Social media links">
            {[
              {
                name: 'Twitter',
                href: '#',
                icon: (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M14.5 2.5a6.5 6.5 0 01-1.89.52A3.3 3.3 0 0014.1 1a6.6 6.6 0 01-2.09.8A3.28 3.28 0 008 4.8a9.3 9.3 0 01-6.75-3.42 3.28 3.28 0 001.01 4.38 3.26 3.26 0 01-1.48-.41v.04a3.28 3.28 0 002.63 3.22 3.3 3.3 0 01-1.48.06 3.28 3.28 0 003.07 2.28 6.58 6.58 0 01-4.86 1.36 9.27 9.27 0 005.03 1.47c6.04 0 9.34-5 9.34-9.34l-.01-.43A6.67 6.67 0 0016 2.5h-1.5z"/>
                  </svg>
                ),
              },
              {
                name: 'LinkedIn',
                href: '#',
                icon: (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M0 1.15C0 .52.53 0 1.18 0h13.64C15.47 0 16 .52 16 1.15v13.7c0 .63-.53 1.15-1.18 1.15H1.18C.53 16 0 15.48 0 14.85V1.15zM4.8 13.5V6.17H2.44V13.5H4.8zm-1.18-8.3a1.38 1.38 0 100-2.75 1.38 1.38 0 000 2.75zM13.5 13.5V9.58c0-2.34-.5-4.14-3.24-4.14-1.31 0-2.2.72-2.56 1.4h-.04V5.57H5.3c.03.66 0 7.93 0 7.93H7.66V9.93c0-.99.19-1.96 1.42-1.96 1.21 0 1.23 1.13 1.23 2.02V13.5H13.5z"/>
                  </svg>
                ),
              },
              {
                name: 'Instagram',
                href: '#',
                icon: (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 0C5.83 0 5.56.01 4.7.05 3.85.09 3.27.22 2.76.42c-.52.2-.96.47-1.4.91C.92 1.77.65 2.21.45 2.73.25 3.24.12 3.82.07 4.67.03 5.53 0 5.8 0 8s.03 2.47.07 3.33c.05.85.18 1.43.38 1.94.2.52.47.96.91 1.4.44.44.88.71 1.4.91.51.2 1.09.33 1.94.38.86.04 1.13.05 3.3.05s2.44-.01 3.3-.05c.85-.05 1.43-.18 1.94-.38.52-.2.96-.47 1.4-.91.44-.44.71-.88.91-1.4.2-.51.33-1.09.38-1.94.04-.86.05-1.13.05-3.3s-.01-2.44-.05-3.3c-.05-.85-.18-1.43-.38-1.94-.2-.52-.47-.96-.91-1.4C14.23.92 13.79.65 13.27.45 12.76.25 12.18.12 11.33.07 10.47.03 10.2 0 8 0zm0 1.44c2.14 0 2.39.01 3.23.05.78.04 1.2.16 1.48.27.37.14.64.32.92.6.28.28.46.55.6.92.11.28.23.7.27 1.48.04.84.05 1.09.05 3.24s-.01 2.4-.05 3.24c-.04.78-.16 1.2-.27 1.48-.14.37-.32.64-.6.92-.28.28-.55.46-.92.6-.28.11-.7.23-1.48.27-.84.04-1.09.05-3.23.05s-2.39-.01-3.23-.05c-.78-.04-1.2-.16-1.48-.27-.37-.14-.64-.32-.92-.6-.28-.28-.46-.55-.6-.92-.11-.28-.23-.7-.27-1.48C1.45 10.4 1.44 10.14 1.44 8s.01-2.4.05-3.24c.04-.78.16-1.2.27-1.48.14-.37.32-.64.6-.92.28-.28.55-.46.92-.6.28-.11.7-.23 1.48-.27.84-.04 1.09-.05 3.24-.05zM8 3.89a4.11 4.11 0 100 8.22 4.11 4.11 0 000-8.22zm0 6.78a2.67 2.67 0 110-5.34 2.67 2.67 0 010 5.34zm5.23-6.95a.96.96 0 11-1.92 0 .96.96 0 011.92 0z"/>
                  </svg>
                ),
              },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="footer__social-link"
                aria-label={`Follow us on ${social.name}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Link Columns */}
        {Object.entries(FOOTER_LINKS).map(([group, links]) => (
          <nav key={group} className="footer__col" aria-label={`${group} links`}>
            <h3 className="footer__col-title">{group}</h3>
            <ul className="footer__col-links">
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className="footer__link">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copyright">
            © {currentYear} PRISM Financial Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="footer__bottom-badges">
            <span className="badge badge-success">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path d="M5 1L1 3v3c0 2 1.6 3.8 4 4.5 2.4-.7 4-2.5 4-4.5V3L5 1z" fill="currentColor"/>
              </svg>
              ISO 27001 Certified
            </span>
            <span className="badge badge-info">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <rect x="1" y="3" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1"/>
                <path d="M3 3V2a2 2 0 014 0v1" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
              </svg>
              RBI Compliant
            </span>
          </div>

          <p className="footer__disclaimer">
            PRISM is not a credit bureau and does not alter credit scores.
            Credit decisions are solely made by lenders.
          </p>
        </div>
      </div>
    </footer>
  );
}
