import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Avatar from './Avatar';
import './ProfileMenu.css';

// Navbar profile button + dropdown. The name, email and role all come from
// AuthContext (useAuth) — nothing is copied into this component, so when the
// profile is edited on the Dashboard this menu updates immediately.
function ProfileMenu() {
  const { profile, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  // While the dropdown is open: close it on an outside click or Escape.
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  // Go to the Dashboard and ask it to open the edit form (see ProfileCard).
  const handleEditProfile = () => {
    closeMenu();
    navigate('/dashboard', { state: { editProfile: true } });
  };

  // Not logged in -> no profile button (the Navbar shows Login / Register).
  if (!profile) return null;

  const handleLogout = () => {
    closeMenu();
    logout();
    navigate('/');
  };

  const firstName = profile.name.trim().split(/\s+/)[0] || 'Profile';

  return (
    <div className="profile-menu" ref={menuRef}>
      <button
        type="button"
        ref={buttonRef}
        className="profile-trigger"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`Profile menu for ${profile.name}`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <Avatar name={profile.name} size="sm" />
        <span className="profile-trigger-name">{firstName}</span>
        <span className="profile-caret" aria-hidden="true">▾</span>
      </button>

      {isOpen && (
        <div className="profile-dropdown" role="menu">
          <div className="profile-dropdown-header">
            <Avatar name={profile.name} size="md" />
            <div className="profile-dropdown-info">
              <p className="profile-dropdown-name">{profile.name}</p>
              <p className="profile-dropdown-email">{profile.email}</p>
              <span className="badge badge-active">{profile.role}</span>
            </div>
          </div>

          <Link
            to="/dashboard"
            className="profile-dropdown-item"
            role="menuitem"
            onClick={closeMenu}
          >
            👤 View Profile
          </Link>
          <button
            type="button"
            className="profile-dropdown-item"
            role="menuitem"
            onClick={handleEditProfile}
          >
            ✏️ Edit Profile
          </button>
          <Link
            to="/sell-crop"
            className="profile-dropdown-item"
            role="menuitem"
            onClick={closeMenu}
          >
            🌾 Sell Your Crop
          </Link>
          <button
            type="button"
            className="profile-dropdown-item"
            role="menuitem"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

          <p className="profile-dropdown-note">
            Account saved in this browser only.
          </p>
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;
