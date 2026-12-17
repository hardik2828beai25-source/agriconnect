import './Avatar.css';

// "Ramesh Kumar" -> "RK", "Ramesh" -> "R". Used for the profile avatar so the
// Navbar and Dashboard show the same initials from the same profile data.
function getInitials(name) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toUpperCase();
}

function Avatar({ name, size = 'md' }) {
  return (
    <span className={`avatar avatar-${size}`} aria-hidden="true">
      {getInitials(name)}
    </span>
  );
}

export default Avatar;
