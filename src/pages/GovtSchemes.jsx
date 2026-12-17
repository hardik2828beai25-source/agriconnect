import SchemeCard from '../components/SchemeCard';
import { govtSchemes } from '../data/mockData';

function GovtSchemes() {
  return (
    <div className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Government Schemes</span>
          <h2 className="section-title">Connect directly with government support</h2>
          <p className="section-sub">
            No agent required — browse schemes and subsidies farmers can access on their own.
          </p>
        </div>

        <div className="grid grid-3">
          {govtSchemes.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default GovtSchemes;
