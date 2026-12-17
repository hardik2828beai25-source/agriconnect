import { useState } from 'react';
import CropCard from '../components/CropCard';
import { crops as sampleCrops } from '../data/mockData';
import { useListings } from '../context/ListingsContext';

// Emoji shown on the card for crops listed through the "Sell Your Crop" form.
const CATEGORY_ICONS = {
  Grains: '🌾', 'Cash Crops': '🌿', Oilseeds: '🌻', Pulses: '🫘',
  Vegetables: '🥕', Fruits: '🍎', Spices: '🌶️', Other: '🌱',
};

const money = (n) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 });

// Turn a saved listing into the same shape the sample crops use.
const listingToCrop = (l) => ({
  id: `listing-${l.id}`,
  name: l.crop,
  image: CATEGORY_ICONS[l.category] || '🌱',
  farmer: l.farmer || 'AgriConnect Farmer',
  location: l.location,
  quantity: `${money(l.quantityKg)} kg`,
  price: `₹${money(l.pricePerKg)} / kg`,
  category: l.category,
  description: l.description,
});

function Marketplace() {
  const { allListings } = useListings();
  // Newly listed crops appear first, followed by the sample crops.
  const crops = [...allListings.filter((l) => l.status !== 'Sold').map(listingToCrop), ...sampleCrops];
  const categories = ['All', ...new Set(crops.map((crop) => crop.category))];
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Frontend-only filtering: no API call, just array methods on the
  // mock data already loaded in memory.
  const filteredCrops = crops.filter((crop) => {
    const matchesSearch = crop.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || crop.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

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
              <CropCard key={crop.id} crop={crop} />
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
