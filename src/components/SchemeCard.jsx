import './SchemeCard.css';

function SchemeCard({ scheme }) {
  return (
    <div className="card scheme-card">
      <span className="scheme-icon">{scheme.icon}</span>
      <h3>{scheme.name}</h3>
      <p className="scheme-benefit">{scheme.benefit}</p>
      <p className="scheme-desc">{scheme.description}</p>
      <button className="btn btn-secondary btn-sm">Check Eligibility</button>
    </div>
  );
}

export default SchemeCard;
