import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import ThemeToggle from './ThemeToggle';
import ProfileMenu from './ProfileMenu';
import AccountButton from './AccountButton';
import './Navbar.css';

// List of nav links kept as data so the JSX below can just .map() over it
// instead of repeating the same <NavLink> markup six times.
const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/market-prices', label: 'Market Prices' },
  { to: '/crop-knowledge', label: 'Crop Knowledge' },
  { to: '/weather', label: 'Weather' },
  { to: '/products', label: 'Products' },
  { to: '/govt-schemes', label: 'Govt Schemes' },
  { to: '/about', label: 'About' },
];

function Navbar() {
  // useState controls whether the mobile menu is open or closed.
  // This is a simple frontend-only interaction — no backend involved.
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);
  const { cartCount, wishlistCount, openCart } = useShop();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="navbar-logo-mark">🌱</span>
          AgriConnect
        </Link>

        {/* Desktop + mobile nav links (mobile visibility handled via CSS) */}
        <nav className={`navbar-links ${isOpen ? 'is-open' : ''}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `navbar-link ${isActive ? 'is-active' : ''}`}
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}
          {/* Wishlist and cart counters — update live when products are added */}
          <div className="navbar-counters">
            <span className="navbar-counter" title="Wishlist">
              ♥ <span className="navbar-counter-num">{wishlistCount}</span>
            </span>
            <button
              type="button"
              className="navbar-counter navbar-cart-btn"
              title="Open cart"
              aria-label={`Open cart, ${cartCount} items`}
              onClick={() => { closeMenu(); openCart(); }}
            >
              🛒 <span className="navbar-counter-num">{cartCount}</span>
            </button>
          </div>
        </nav>

        {/* Right-hand controls stay visible on every screen size. The theme
            toggle and profile menu read their data from context (ThemeContext
            and AuthContext) — Navbar passes them no props. */}
        <div className="navbar-actions">
          <ThemeToggle />
          {/* Logged out: Login / Register form button. Logged in: profile menu. */}
          <AccountButton />
          <ProfileMenu />

          {/* Hamburger toggle — only shown on small screens via CSS */}
          <button
            className="navbar-toggle"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
