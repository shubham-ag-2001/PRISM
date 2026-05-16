import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants/routes';
import { DEMO_CREDENTIALS } from '../../constants/demoData';
import { validateLoginForm, validateRegisterForm } from '../../utils/validators';
import Spinner from '../../components/ui/Spinner';
import '../../styles/pages/AuthPage.css';

// ─────────────────────────────────────────────────────────────
// Demo hint banner (click-to-fill)
// ─────────────────────────────────────────────────────────────
function DemoHintBanner({ onFill }) {
  return (
    <div className="auth-demo-banner">
      <div className="auth-demo-banner__left">
        <span className="auth-demo-banner__icon" aria-hidden="true">🎯</span>
        <div>
          <div className="auth-demo-banner__title">Try the Demo Account</div>
          <div className="auth-demo-banner__creds">
            <code>{DEMO_CREDENTIALS.email}</code>
            <span>/</span>
            <code>{DEMO_CREDENTIALS.password}</code>
          </div>
        </div>
      </div>
      <button
        type="button"
        id="fill-demo-btn"
        className="btn btn--sm auth-demo-banner__btn"
        onClick={onFill}
      >
        Auto-fill →
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Login Form
// ─────────────────────────────────────────────────────────────
function LoginForm({ onSwitch }) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiErr, setApiErr] = useState('');
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname ?? ROUTES.DASHBOARD;

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: '' }));
    setApiErr('');
  };

  const fillDemo = () => {
    setValues({ email: DEMO_CREDENTIALS.email, password: DEMO_CREDENTIALS.password });
    setErrors({});
    setApiErr('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateLoginForm(values);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      await login(values);
      navigate(from, { replace: true });
    } catch (err) {
      setApiErr(err.message ?? 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate aria-label="Login form">
      <h2 className="auth-form__title">Welcome back</h2>
      <p className="auth-form__sub">Sign in to access your PRISM score.</p>

      {/* Demo hint */}
      <DemoHintBanner onFill={fillDemo} />

      {apiErr && <div className="auth-api-error" role="alert">{apiErr}</div>}

      <div className="form-field">
        <label htmlFor="login-email" className="form-label">Email address</label>
        <input
          id="login-email" name="email" type="email"
          className={`form-input ${errors.email ? 'form-input--error' : ''}`}
          placeholder="you@example.com" value={values.email}
          onChange={handleChange} autoComplete="email"
        />
        {errors.email && <span className="form-error">{errors.email}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="login-password" className="form-label">Password</label>
        <input
          id="login-password" name="password" type="password"
          className={`form-input ${errors.password ? 'form-input--error' : ''}`}
          placeholder="••••••••" value={values.password}
          onChange={handleChange} autoComplete="current-password"
        />
        {errors.password && <span className="form-error">{errors.password}</span>}
      </div>

      <button id="login-submit-btn" type="submit" className="btn btn--primary btn--full btn--lg" disabled={loading}>
        {loading
          ? <><Spinner size="sm" color="#050b18" /><span>Signing in…</span></>
          : <span>Sign In</span>
        }
      </button>

      <p className="auth-form__switch">
        Don't have an account?{' '}
        <button type="button" className="auth-form__switch-btn" onClick={onSwitch}>Create one free</button>
      </p>
    </form>
  );
}

// ─────────────────────────────────────────────────────────────
// Register Form
// ─────────────────────────────────────────────────────────────
function RegisterForm({ onSwitch }) {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [values, setValues] = useState({ fullName: '', email: '', phone: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiErr, setApiErr] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: '' }));
    setApiErr('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateRegisterForm(values);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      await register(values);
      navigate(ROUTES.DASHBOARD, { replace: true });
    } catch (err) {
      setApiErr(err.message ?? 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate aria-label="Registration form">
      <h2 className="auth-form__title">Create your account</h2>
      <p className="auth-form__sub">Get your PRISM score free in under 2 minutes.</p>

      {apiErr && <div className="auth-api-error" role="alert">{apiErr}</div>}

      <div className="form-field">
        <label htmlFor="reg-fullname" className="form-label">Full name</label>
        <input id="reg-fullname" name="fullName" type="text"
          className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
          placeholder="Rahul Sharma" value={values.fullName}
          onChange={handleChange} autoComplete="name" />
        {errors.fullName && <span className="form-error">{errors.fullName}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="reg-email" className="form-label">Email address</label>
        <input id="reg-email" name="email" type="email"
          className={`form-input ${errors.email ? 'form-input--error' : ''}`}
          placeholder="you@example.com" value={values.email}
          onChange={handleChange} autoComplete="email" />
        {errors.email && <span className="form-error">{errors.email}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="reg-phone" className="form-label">Mobile number</label>
        <div className="form-input-group">
          <span className="form-input-prefix">🇮🇳 +91</span>
          <input id="reg-phone" name="phone" type="tel"
            className={`form-input form-input--prefixed ${errors.phone ? 'form-input--error' : ''}`}
            placeholder="9876543210" value={values.phone}
            onChange={handleChange} autoComplete="tel" maxLength={10} />
        </div>
        {errors.phone && <span className="form-error">{errors.phone}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="reg-password" className="form-label">Password</label>
        <input id="reg-password" name="password" type="password"
          className={`form-input ${errors.password ? 'form-input--error' : ''}`}
          placeholder="Min 8 chars, 1 uppercase, 1 digit" value={values.password}
          onChange={handleChange} autoComplete="new-password" />
        {errors.password && <span className="form-error">{errors.password}</span>}
        <span className="form-hint">Min. 8 characters, 1 uppercase letter, 1 digit</span>
      </div>

      <button id="register-submit-btn" type="submit" className="btn btn--primary btn--full btn--lg" disabled={loading}>
        {loading
          ? <><Spinner size="sm" color="#050b18" /><span>Creating account…</span></>
          : <span>Create Free Account</span>
        }
      </button>

      <p className="auth-form__legal">
        By signing up you agree to our{' '}
        <a href="#" className="auth-form__legal-link">Terms</a> and{' '}
        <a href="#" className="auth-form__legal-link">Privacy Policy</a>.
      </p>

      <p className="auth-form__switch">
        Already have an account?{' '}
        <button type="button" className="auth-form__switch-btn" onClick={onSwitch}>Sign in</button>
      </p>
    </form>
  );
}

// ─────────────────────────────────────────────────────────────
// Role Selection
// ─────────────────────────────────────────────────────────────
function RoleSelection({ onSelectRole }) {
  return (
    <div className="auth-form" style={{ animation: 'fade-in 0.3s ease-out' }}>
      <h2 className="auth-form__title">How would you like to continue?</h2>
      <p className="auth-form__sub">Select your account type to proceed.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
        <button
          type="button"
          onClick={() => onSelectRole('gig_worker')}
          style={{ display: 'flex', alignItems: 'center', padding: '1.5rem', border: '1px solid var(--clr-border)', borderRadius: '12px', background: 'var(--clr-bg-card)', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s ease', color: 'inherit' }}
          onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--clr-primary)'}
          onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--clr-border)'}
        >
          <span style={{ fontSize: '2rem', marginRight: '1rem' }}>🧑‍💻</span>
          <div>
            <div style={{ fontWeight: '600', fontSize: '1.1rem', color: 'var(--clr-text-main)' }}>I am a Borrower</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--clr-text-muted)', marginTop: '0.2rem' }}>Check my score and apply for loans</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectRole('lender')}
          style={{ display: 'flex', alignItems: 'center', padding: '1.5rem', border: '1px solid var(--clr-border)', borderRadius: '12px', background: 'var(--clr-bg-card)', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s ease', color: 'inherit' }}
          onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--clr-primary)'}
          onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--clr-border)'}
        >
          <span style={{ fontSize: '2rem', marginRight: '1rem' }}>🏦</span>
          <div>
            <div style={{ fontWeight: '600', fontSize: '1.1rem', color: 'var(--clr-text-main)' }}>I am a Lender / Partner</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--clr-text-muted)', marginTop: '0.2rem' }}>Review applicants and check scores</div>
          </div>
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Lender Auth Form (OTP)
// ─────────────────────────────────────────────────────────────
function LenderAuthForm({ onBack }) {
  const { sendLenderOtp, verifyLenderOtp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [step, setStep] = useState('SEND'); // 'SEND' | 'VERIFY'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname ?? ROUTES.LENDER_DASHBOARD;

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!phone || phone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await sendLenderOtp(phone);
      setStep('VERIFY');
    } catch (err) {
      setError(err.message ?? 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp || otp.length < 4) {
      setError('Please enter a valid OTP.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await verifyLenderOtp(phone, otp);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message ?? 'Invalid OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-form" style={{ animation: 'fade-in 0.3s ease-out' }}>
      <button type="button" className="auth-back-link" style={{ marginBottom: '1rem', padding: 0 }} onClick={onBack}>← Change Role</button>
      <h2 className="auth-form__title">Lender Portal</h2>
      <p className="auth-form__sub">
        {step === 'SEND' ? 'Enter your registered mobile number to receive an OTP.' : `Enter the OTP sent to +91 ${phone}`}
      </p>

      {error && <div className="auth-api-error" role="alert">{error}</div>}

      {step === 'SEND' ? (
        <form onSubmit={handleSendOtp} noValidate>
          <div className="form-field">
            <label htmlFor="lender-phone" className="form-label">Mobile number</label>
            <div className="form-input-group">
              <span className="form-input-prefix">🇮🇳 +91</span>
              <input id="lender-phone" name="phone" type="tel"
                className={`form-input form-input--prefixed ${error ? 'form-input--error' : ''}`}
                placeholder="9000000001" value={phone}
                onChange={(e) => { setPhone(e.target.value); setError(''); }} maxLength={10} />
            </div>
          </div>
          <button type="submit" className="btn btn--primary btn--full btn--lg" disabled={loading}>
            {loading ? <><Spinner size="sm" color="#050b18" /><span>Sending...</span></> : <span>Send OTP</span>}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} noValidate>
          <div className="form-field">
            <label htmlFor="lender-otp" className="form-label">One-Time Password</label>
            <input id="lender-otp" name="otp" type="text"
              className={`form-input ${error ? 'form-input--error' : ''}`}
              placeholder="123456" value={otp}
              onChange={(e) => { setOtp(e.target.value); setError(''); }} maxLength={6} />
          </div>
          <button type="submit" className="btn btn--primary btn--full btn--lg" disabled={loading}>
            {loading ? <><Spinner size="sm" color="#050b18" /><span>Verifying...</span></> : <span>Verify & Login</span>}
          </button>
          <p className="auth-form__switch" style={{ marginTop: '1rem' }}>
            Didn't receive code?{' '}
            <button type="button" className="auth-form__switch-btn" onClick={handleSendOtp} disabled={loading}>Resend OTP</button>
          </p>
        </form>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Auth Page
// ─────────────────────────────────────────────────────────────
export default function AuthPage() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';
  const [mode, setMode] = useState(initialMode);
  const [role, setRole] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      // Route lenders to the lender portal, everyone else to the user dashboard
      const isLender = user?.role?.toUpperCase?.()?.includes('LENDER');
      navigate(isLender ? ROUTES.LENDER_DASHBOARD : ROUTES.DASHBOARD, { replace: true });
    }
  }, [isAuthenticated, navigate, user]);

  return (
    <div className="auth-page">
      {/* Left decorative panel */}
      <div className="auth-panel" aria-hidden="true">
        <div className="auth-panel__orb auth-panel__orb--1" />
        <div className="auth-panel__orb auth-panel__orb--2" />
        <div className="auth-panel__content">
          <div className="auth-panel__logo">
            <svg width="36" height="36" viewBox="0 0 28 28" fill="none">
              <polygon points="14,2 26,24 2,24" fill="url(#auth-prism)" />
              <polygon points="14,8 22,22 6,22" fill="rgba(5,11,24,0.7)" />
              <defs>
                <linearGradient id="auth-prism" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#00d68f" />
                  <stop offset="100%" stopColor="#00b4d8" />
                </linearGradient>
              </defs>
            </svg>
            <span className="auth-panel__logo-name">PRISM</span>
          </div>

          <h1 className="auth-panel__headline">
            Your gig work,<br />
            <span className="gradient-text">finally recognised</span>
          </h1>
          <p className="auth-panel__body">
            India's first credit score for gig workers. No loan history needed.
            Results in 30 seconds.
          </p>

          <div className="auth-panel__features">
            {[
              { icon: '⚡', text: 'Score in 30 seconds' },
              { icon: '🔒', text: '256-bit encryption' },
              { icon: '🏦', text: 'Accepted by leading banks' },
              { icon: '🆓', text: 'Always 100% free' },
            ].map(({ icon, text }) => (
              <div key={text} className="auth-panel__feature">
                <span className="auth-panel__feature-icon">{icon}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className="auth-panel__score-preview glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--clr-text-muted)', fontWeight: 600 }}>Demo PRISM Score</span>
              <span className="badge badge--cyan">Very Good</span>
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-0.03em' }} className="gradient-text">751</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--clr-text-muted)', marginTop: '0.3rem' }}>
              Ramesh Kumar · Swiggy Delivery Partner
            </div>
          </div>
        </div>
      </div>

      {/* Right: Auth form */}
      <div className="auth-form-panel">
        <div className="auth-form-panel__inner">
          {role === null ? (
            <>
              <RoleSelection onSelectRole={setRole} />
              <Link to={ROUTES.HOME} className="auth-back-link" style={{ marginTop: '2rem' }}>← Back to home</Link>
            </>
          ) : role === 'gig_worker' ? (
            <div style={{ animation: 'fade-in 0.3s ease-out' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <button type="button" className="auth-back-link" style={{ padding: 0 }} onClick={() => setRole(null)}>← Change Role</button>
              </div>
              <div className="auth-tabs" role="tablist">
                <button id="tab-login" role="tab" aria-selected={mode === 'login'}
                  className={`auth-tab ${mode === 'login' ? 'auth-tab--active' : ''}`}
                  onClick={() => setMode('login')}>
                  Sign In
                </button>
                <button id="tab-register" role="tab" aria-selected={mode === 'register'}
                  className={`auth-tab ${mode === 'register' ? 'auth-tab--active' : ''}`}
                  onClick={() => setMode('register')}>
                  Create Account
                </button>
              </div>

              {mode === 'login'
                ? <LoginForm onSwitch={() => setMode('register')} />
                : <RegisterForm onSwitch={() => setMode('login')} />
              }
            </div>
          ) : (
            <LenderAuthForm onBack={() => setRole(null)} />
          )}
        </div>
      </div>
    </div>
  );
}
