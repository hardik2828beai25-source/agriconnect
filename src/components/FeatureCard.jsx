import { Link } from 'react-router-dom';
import './FeatureCard.css';

// FeatureCard is a "dumb" presentational component: it receives all of
// its content through props and renders it. This is what lets Home.jsx
// build 6 cards with a single .map() instead of copy-pasting JSX.
function FeatureCard({ icon, title, description, link, linkText }) {
  return (
    <div className="card feature-card">
      <div className="feature-icon">{icon}</div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{description}</p>
      <Link to={link} className="feature-link">
        {linkText} →
      </Link>
    </div>
  );
}

export default FeatureCard;
