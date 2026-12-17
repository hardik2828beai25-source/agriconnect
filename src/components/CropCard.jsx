import { useState } from 'react';
import './CropCard.css';

// CropCard shows one crop listing. Clicking "View Details" opens a small
// modal with the full description — a frontend-only interaction, no
// backend request involved. isFavorite/heart toggle is local UI state.
function CropCard({ crop }) {
  const [showDetails, setShowDetails] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [buyerMessage, setBuyerMessage] = useState('');
  const [requestSent, setRequestSent] = useState(false);

  // Sends a "direct connect" request straight to the farmer — this is
  // the no-middleman flow: buyer message goes to the farmer, not a broker.
  const handleSendRequest = (e) => {
    e.preventDefault();
    if (buyerMessage.trim() === '') return;
    setRequestSent(true);
  };

  const closeModal = () => {
    setShowDetails(false);
    setRequestSent(false);
    setBuyerMessage('');
  };

  return (
    <>
      <div className="card crop-card">
        <div className="crop-card-image">
          <span>{crop.image}</span>
          <button
            className={`crop-favorite ${isFavorite ? 'is-active' : ''}`}
            aria-label="Save to favorites"
            onClick={() => setIsFavorite((prev) => !prev)}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>

        <div className="crop-card-body">
          <div className="crop-card-top">
            <h3>{crop.name}</h3>
            <span className="badge badge-active">{crop.category}</span>
          </div>
          <p className="crop-meta">👤 {crop.farmer}</p>
          <p className="crop-meta">📍 {crop.location}</p>
          <p className="crop-meta">⚖️ {crop.quantity}</p>
          <p className="crop-price">{crop.price}</p>

          <button className="btn btn-primary btn-block" onClick={() => setShowDetails(true)}>
            View Details
          </button>
        </div>
      </div>

      {/* Simple modal — only rendered when showDetails is true.
          This is conditional rendering driven by useState. */}
      {showDetails && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal} aria-label="Close">
              ✕
            </button>
            <div className="modal-image">{crop.image}</div>
            <h3>{crop.name}</h3>
            <p className="crop-price">{crop.price}</p>
            <p>{crop.description}</p>
            <ul className="modal-facts">
              <li><strong>Farmer:</strong> {crop.farmer}</li>
              <li><strong>Location:</strong> {crop.location}</li>
              <li><strong>Quantity:</strong> {crop.quantity}</li>
              <li><strong>Category:</strong> {crop.category}</li>
            </ul>

            {/* Direct-connect request form — no middleman, message goes
                straight to the farmer listed above. UI-only demo. */}
            {requestSent ? (
              <div className="direct-request-success">
                ✅ Request sent directly to {crop.farmer}. No agent involved.
              </div>
            ) : (
              <form onSubmit={handleSendRequest} className="direct-request-form">
                <label htmlFor="buyerMessage">Message the farmer directly</label>
                <textarea
                  id="buyerMessage"
                  rows="3"
                  placeholder={`e.g. Interested in your ${crop.name}, can we discuss quantity?`}
                  value={buyerMessage}
                  onChange={(e) => setBuyerMessage(e.target.value)}
                />
                <button type="submit" className="btn btn-gold btn-block">
                  Send Direct Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default CropCard;
