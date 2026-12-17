import { memo, useState } from 'react';
import MemoCropCard from '../components/MemoCropCard';
import { filterCrops } from '../utils/crops';

const CropsPanel = memo(function CropsPanel({ crops }) {
  const [search, setSearch] = useState('');
  const visible = filterCrops(crops, { search });

  return (
    <div>
      <input
        type="search"
        className="search-input"
        aria-label="Search crops"
        placeholder="Search crops (e.g. Wheat, Rice)..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {visible.length > 0 ? (
        <div className="grid grid-3">
          {visible.map((crop) => (
            <MemoCropCard key={crop.id} crop={crop} />
          ))}
        </div>
      ) : (
        <p className="empty-state">No crops match your search. Try a different term.</p>
      )}
    </div>
  );
});

export default CropsPanel;
