import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../context/AuthContext';
import Avatar from './Avatar';
import './ProfileCard.css';

// Loose but sensible email check: something@something.tld, no spaces.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Returns an object of error messages (empty object = form is valid).
function validateProfile(values) {
  const errors = {};

  const name = values.name.trim();
  if (!name) {
    errors.name = 'Name is required.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address, e.g. name@example.com.';
  }

  if (!values.role) {
    errors.role = 'Please choose a role.';
  } else if (!ROLES.includes(values.role)) {
    errors.role = 'Please choose one of the available roles.';
  }

  return errors;
}

// Shows the shared farmer profile and lets the user edit it.
//
// The profile itself comes from AuthContext. While the form is open, the
// typed values live in a local "draft" so that half-typed or invalid text never
// reaches the shared profile (and the Navbar). Only "Save Changes" with valid
// data calls updateProfile(), which updates the context for everyone.
function ProfileCard() {
  const { profile, updateProfile } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const cardRef = useRef(null);
  const nameInputRef = useRef(null);

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(profile);
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const startEditing = () => {
    setDraft(profile);
    setErrors({});
    setSaved(false);
    setIsEditing(true);
  };

  // The Navbar's "Edit Profile" menu item navigates here with
  // { state: { editProfile: true } }. Open the form, then clear that flag so a
  // page refresh doesn't re-open it.
  useEffect(() => {
    if (!location.state?.editProfile) return;
    if (!isEditing) startEditing();
    cardRef.current?.scrollIntoView({ block: 'start' });
    navigate(location.pathname, { replace: true, state: null });
    // Runs once per navigation (location.key changes each time).
  }, [location.key]);

  // Put the cursor in the first field when the form opens.
  useEffect(() => {
    if (isEditing) nameInputRef.current?.focus();
  }, [isEditing]);

  // Hide the "saved" message after a few seconds.
  useEffect(() => {
    if (!saved) return undefined;
    const timer = setTimeout(() => setSaved(false), 4000);
    return () => clearTimeout(timer);
  }, [saved]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setDraft((prev) => ({ ...prev, [name]: value }));
    // Clear that field's error as soon as the user starts fixing it.
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = validateProfile(draft);
    setErrors(newErrors);

    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) {
      document.getElementById(`profile-${firstInvalid}`)?.focus();
      return;
    }

    // Valid -> update the shared context. Navbar + Dashboard re-render at once.
    const result = updateProfile({
      name: draft.name.trim(),
      email: draft.email.trim(),
      role: draft.role,
    });
    if (!result.ok) {
      setErrors({ email: result.error });
      document.getElementById('profile-email')?.focus();
      return;
    }
    setIsEditing(false);
    setSaved(true);
  };

  const handleCancel = () => {
    setDraft(profile);
    setErrors({});
    setIsEditing(false);
  };

  return (
    <div className="card profile-card" ref={cardRef}>
      {!isEditing ? (
        <>
          <div className="profile-card-main">
            <Avatar name={profile.name} size="lg" />
            <div className="profile-card-details">
              <h3 className="profile-card-name">{profile.name}</h3>
              <p className="profile-card-email">{profile.email}</p>
              <span className="badge badge-active">Role: {profile.role}</span>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={startEditing}>
              ✏️ Edit Profile
            </button>
          </div>

          {saved && (
            <p className="profile-saved" role="status">
              ✅ Profile updated. The Navbar now shows your new details too.
            </p>
          )}
          <p className="profile-note">
            Your account is saved in this browser only (there is no server yet).
          </p>
        </>
      ) : (
        <form onSubmit={handleSubmit} noValidate aria-label="Edit profile">
          <h3 className="profile-form-title">Edit Profile</h3>

          <div className="form-group">
            <label htmlFor="profile-name">Name</label>
            <input
              id="profile-name"
              name="name"
              type="text"
              ref={nameInputRef}
              value={draft.name}
              onChange={handleChange}
              placeholder="Your full name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'profile-name-error' : undefined}
            />
            {errors.name && (
              <span id="profile-name-error" className="form-error" role="alert">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="profile-email">Email</label>
            <input
              id="profile-email"
              name="email"
              type="email"
              value={draft.email}
              onChange={handleChange}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'profile-email-error' : undefined}
            />
            {errors.email && (
              <span id="profile-email-error" className="form-error" role="alert">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="profile-role">Role</label>
            <select
              id="profile-role"
              name="role"
              value={draft.role}
              onChange={handleChange}
              aria-invalid={Boolean(errors.role)}
              aria-describedby={errors.role ? 'profile-role-error' : undefined}
            >
              {ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            {errors.role && (
              <span id="profile-role-error" className="form-error" role="alert">
                {errors.role}
              </span>
            )}
          </div>

          <div className="profile-form-actions">
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default ProfileCard;
