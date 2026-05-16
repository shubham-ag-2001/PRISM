import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { ROUTES } from '../../constants/routes';
import '../../styles/components/Navbar.css';

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <button
      id="theme-toggle-btn"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      <span className="theme-toggle__icon theme-toggle__icon--sun" aria-hidden="true">☀️</span>
      <span className="theme-toggle__icon theme-toggle__icon--moon" aria-hidden="true">🌙</span>
    </button>
  );
}

const NAV_LINKS = [
  { label: 'Home',       to: ROUTES.HOME },
  { label: 'Dashboard',  to: ROUTES.DASHBOARD },
  { label: 'My Score',   to: ROUTES.RECOMMENDATIONS },
];

/**
 * Navbar — Fixed header with scroll-aware glassmorphism,
 * auth-aware nav links, and mobile hamburger menu.
 */
export default function Navbar() {
  const [scrolled,    setScrolled   ] = useState(false);
  const [mobileOpen,  setMobileOpen ] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const isLender = !!user?.role?.toUpperCase?.()?.includes('LENDER');


  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Close mobile nav on route change
  useEffect(() => { setMobileOpen(false); }, []);

  const handleLogout = () => {
    logout();
    navigate(ROUTES.HOME);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="banner">
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to={ROUTES.HOME} className="navbar__logo" aria-label="PRISM home">
          <div className="navbar__logo-icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
              <polygon points="14,2 26,24 2,24" fill="url(#nav-prism-grad)" />
              <polygon className="prism-logo-inner" points="14,8 22,22 6,22" />
              <defs>
                <linearGradient id="nav-prism-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#00d68f" />
                  <stop offset="100%" stopColor="#00b4d8" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="navbar__logo-text">
            <span className="navbar__logo-name">PRISM</span>
            <span className="navbar__logo-sub">Credit Intelligence</span>
          </div>
        </Link>

        {/* Desktop nav — only show authenticated links when logged in */}
        <nav className="navbar__links" aria-label="Primary navigation">
          <NavLink to={ROUTES.HOME} className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`} end>
            Home
          </NavLink>
          {isAuthenticated && isLender && (
            <NavLink to={ROUTES.LENDER_DASHBOARD} className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}>
              Lender Portal
            </NavLink>
          )}
          {isAuthenticated && !isLender && (
            <>
              <NavLink to={ROUTES.DASHBOARD} className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}>
                Dashboard
              </NavLink>
              <NavLink to={ROUTES.RECOMMENDATIONS} className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}>
                My Recommendations
              </NavLink>
            </>
          )}
        </nav>

        {/* Desktop actions */}
        <div className="navbar__actions">
          <ThemeToggle />
          {isAuthenticated ? (
            <>
              <div className="navbar__user-chip">
                <span className="navbar__user-avatar" aria-hidden="true">
                  {isLender ? '🏦' : (user?.fullName?.[0]?.toUpperCase() ?? '?')}
                </span>
                <span className="navbar__user-name">
                  {isLender
                    ? `+91 ${user?.phone ?? ''}`
                    : (user?.fullName?.split(' ')[0] ?? user?.phone)
                  }
                </span>
              </div>
              <button id="nav-logout-btn" className="btn btn--ghost btn--sm" onClick={handleLogout}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to={ROUTES.AUTH} className="navbar__signin">Sign in</Link>
              <Link to={`${ROUTES.AUTH}?mode=register`} id="nav-get-started" className="btn btn--primary btn--sm">
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={`navbar__mobile ${mobileOpen ? 'navbar__mobile--open' : ''}`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <nav className="navbar__mobile-links">
          <Link to={ROUTES.HOME} className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>Home</Link>
          {isAuthenticated && isLender && (
            <Link to={ROUTES.LENDER_DASHBOARD} className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>Lender Portal</Link>
          )}
          {isAuthenticated && !isLender && (
            <>
              <Link to={ROUTES.DASHBOARD} className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>Dashboard</Link>
              <Link to={ROUTES.RECOMMENDATIONS} className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>My Recommendations</Link>
            </>
          )}
          <div className="navbar__mobile-divider" />
          <div className="navbar__mobile-theme">
            <span className="navbar__mobile-theme-label">Theme</span>
            <ThemeToggle />
          </div>
          <div className="navbar__mobile-divider" />
          {isAuthenticated ? (
            <button className="btn btn--secondary btn--full" onClick={handleLogout}>Sign out</button>
          ) : (
            <>
              <Link to={ROUTES.AUTH} className="btn btn--secondary btn--full" onClick={() => setMobileOpen(false)}>Sign in</Link>
              <Link to={`${ROUTES.AUTH}?mode=register`} className="btn btn--primary btn--full" onClick={() => setMobileOpen(false)}>Get Started Free</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
