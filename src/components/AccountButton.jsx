import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AccountButton.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Navbar button for visitors who are NOT logged in.
//  1. Only a profile-style button is shown.
//  2. Clicking it opens the Login / Register form (same card as the Login page).
//  3. Submitting the form logs in / registers and takes the user to their profile.
// Once logged in, this button disappears and ProfileMenu takes its place.
function AccountButton() {
  const { profile, login, register } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState('login');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  const closeForm = () => {
    setIsOpen(false);
    setFormData({ email: '', password: '' });
    setErrors({});
    setFormError('');
    setMode('login');
  };

  // Close with Escape and lock page scroll while the form is open.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeForm();
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Logged in -> no button (the profile menu is shown instead).
  if (profile) return null;

  const switchMode = (next) => {
    setMode(next);
    setErrors({});
    setFormError('');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!EMAIL_PATTERN.test(formData.email.trim())) newErrors.email = 'Enter a valid email';
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    setErrors(newErrors);
    setFormError('');
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    const action = mode === 'login' ? login : register;
    const result = await action(formData.email, formData.password);
    setLoading(false);

    if (result.ok) {
      closeForm();
      navigate('/dashboard'); // show the user's profile
    } else {
      setFormError(result.error);
    }
  };

  return (
    <>
      <button
        type="button"
        className="profile-trigger account-trigger"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label="Login or register"
        onClick={() => setIsOpen(true)}
      >
        <span className="account-trigger-icon" aria-hidden="true">👤</span>
      </button>

      {isOpen && (
        <div className="account-overlay" onMouseDown={(e) => e.target === e.currentTarget && closeForm()}>
          <div className="card auth-card account-modal" role="dialog" aria-modal="true" aria-label="Login or register">
            <button type="button" className="account-close" aria-label="Close" onClick={closeForm}>
              ✕
            </button>

            <div className="auth-toggle">
              <button type="button" className={mode === 'login' ? 'is-active' : ''} onClick={() => switchMode('login')}>
                Login
              </button>
              <button type="button" className={mode === 'register' ? 'is-active' : ''} onClick={() => switchMode('register')}>
                Register
              </button>
            </div>

            <h2 className="auth-title">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
            <p className="section-sub auth-sub">
              {mode === 'login'
                ? 'Log in to manage your listings and connect with buyers.'
                : 'Join AgriConnect with just your email and a password.'}
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="account-email">Email</label>
                <input
                  id="account-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  autoFocus
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="account-password">Password</label>
                <input
                  id="account-password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 6 characters"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>

              {formError && <p className="form-error auth-form-error" role="alert">{formError}</p>}

              <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default AccountButton;
