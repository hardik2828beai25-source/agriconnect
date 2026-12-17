import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Hero.css';

function Hero() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [showLoginNotice, setShowLoginNotice] = useState(false);

  // "Sell Your Crop": logged-in users go to the form, others get a message.
  const handleSellClick = () => {
    if (profile) {
      navigate('/sell-crop');
    } else {
      setShowLoginNotice(true);
    }
  };

  // Close the message with the Escape key.
  useEffect(() => {
    if (!showLoginNotice) return undefined;
    const onKey = (e) => e.key === 'Escape' && setShowLoginNotice(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [showLoginNotice]);

  return (
    <section className="hero">
      <div className="container hero-inner">
        <span className="eyebrow">Farm to Market, Directly</span>
        <h1 className="hero-title">
          Connecting Farmers. Growing Futures.
        </h1>
        <p className="hero-sub">
          AgriConnect helps farmers list their crops, reach real buyers, and
          access the weather, pricing, and knowledge they need to make
          confident decisions — all in one place.
        </p>
        <div className="hero-actions">
          <Link to="/marketplace" className="btn btn-primary">
            Explore Marketplace
          </Link>
          <button type="button" className="btn btn-gold" onClick={handleSellClick}>
            🌾 Sell Your Crop
          </button>
          <Link to="/about" className="btn btn-secondary">
            Learn More
          </Link>
        </div>
      </div>

      {showLoginNotice && (
        <div className="login-notice-overlay" onClick={() => setShowLoginNotice(false)}>
          <div
            className="login-notice"
            role="alertdialog"
            aria-labelledby="login-notice-title"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="login-notice-icon">🔒</p>
            <h3 id="login-notice-title">Please login to our website</h3>
            <p>You need to be logged in to sell your crop. It only takes a moment!</p>
            <div className="login-notice-actions">
              <Link to="/login" className="btn btn-primary">Login / Register</Link>
              <button type="button" className="btn btn-secondary" onClick={() => setShowLoginNotice(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Hero;
