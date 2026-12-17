import { useMemo, useState } from 'react';
import { crops as sampleCrops } from '../../data/mockData';
import { useListings } from '../../context/ListingsContext';
import MemoCropCard from '../components/MemoCropCard';
import { buildCropList, filterCrops } from '../utils/crops';

// Optimized copy of src/pages/Marketplace.jsx — same markup, same behaviour.
//
// Lecture 77 — useMemo(). In the original, every key typed in the search box
// rebuilds the crop objects, so every card looks "changed". Here the list is
// rebuilt only when a listing is added, the objects stay the same while typing,
// and React.memo() can skip every card that is still on screen.
//
// filterCrops() is not memoized on purpose: its result changes on almost every
// render of this page, so useMemo would be extra work for nothing.
function Marketplace() {
  const { allListings } = useListings();
  const crops = useMemo(() => buildCropList(allListings, sampleCrops), [allListings]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...new Set(crops.map((crop) => crop.category))];
  const filteredCrops = filterCrops(crops, { search: searchTerm, category: activeCategory });

  return (
    <div className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Crop Marketplace</span>
          <h2 className="section-title">Fresh listings, straight from the farm</h2>
          <p className="section-sub">Search or filter to find exactly what you're looking for.</p>
        </div>

        <div className="marketplace-controls">
          <input
            type="text"
            className="search-input"
            placeholder="Search crops (e.g. Wheat, Rice)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-chip ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredCrops.length > 0 ? (
          <div className="grid grid-3">
            {filteredCrops.map((crop) => (
              <MemoCropCard key={crop.id} crop={crop} />
            ))}
          </div>
        ) : (
          <p className="empty-state">No crops match your search. Try a different term.</p>
        )}
      </div>
    </div>
  );
}

export default Marketplace;
