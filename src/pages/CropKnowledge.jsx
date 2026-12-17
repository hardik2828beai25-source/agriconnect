import CropGuideCard from '../components/CropGuideCard';
import { cropGuides } from '../data/mockData';

function CropKnowledge() {
  return (
    <div className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Crop Knowledge</span>
          <h2 className="section-title">Growing guides for common crops</h2>
          <p className="section-sub">Season, soil, and care basics for the crops grown most often on AgriConnect.</p>
        </div>

        <div className="grid grid-3">
          {cropGuides.map((guide) => (
            <CropGuideCard key={guide.id} guide={guide} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default CropKnowledge;
