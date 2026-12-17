import { Link } from 'react-router-dom';
import './Footer.css';

const quickLinks = [
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/market-prices', label: 'Market Prices' },
  { to: '/crop-knowledge', label: 'Crop Knowledge' },
  { to: '/weather', label: 'Weather' },
];

const socialIcons = ['📘', '📸', '🐦', '▶️'];

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="navbar-logo">
            <span className="navbar-logo-mark">🌱</span>
            AgriConnect
          </div>
          <p className="footer-desc">
            Connecting farmers with buyers and putting useful agricultural
            information in reach — one platform for growing better futures.
          </p>
          <div className="footer-socials">
            {socialIcons.map((icon, index) => (
              <span key={index} className="footer-social-icon">{icon}</span>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li>support@agriconnect.example</li>
            <li>+91 98765 43210</li>
            <li>Chandigarh, Punjab, India</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© 2026 AgriConnect. Frontend prototype for academic evaluation.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
