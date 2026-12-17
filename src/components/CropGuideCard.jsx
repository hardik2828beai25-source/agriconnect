import './CropGuideCard.css';

function CropGuideCard({ guide }) {
  return (
    <div className="card guide-card">
      <div className="guide-image">{guide.image}</div>
      <div className="guide-body">
        <h3>{guide.name}</h3>
        <p className="guide-season">🗓️ {guide.season}</p>
        <p className="guide-desc">{guide.description}</p>
        <button className="btn btn-secondary btn-sm">Read Guide</button>
      </div>
    </div>
  );
}

export default CropGuideCard;
