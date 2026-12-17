// Same conversion as src/pages/Marketplace.jsx, where it is private to the
// file. Kept here so the optimized Marketplace and the dashboard share it.
const CATEGORY_ICONS = {
  Grains: '🌾', 'Cash Crops': '🌿', Oilseeds: '🌻', Pulses: '🫘',
  Vegetables: '🥕', Fruits: '🍎', Spices: '🌶️', Other: '🌱',
};

const money = (n) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 });

// Turn a listing saved by the "Sell Your Crop" form into the shape CropCard uses.
export function listingToCrop(listing) {
  return {
    id: `listing-${listing.id}`,
    name: listing.crop,
    image: CATEGORY_ICONS[listing.category] || '🌱',
    farmer: listing.farmer || 'AgriConnect Farmer',
    location: listing.location,
    quantity: `${money(listing.quantityKg)} kg`,
    price: `₹${money(listing.pricePerKg)} / kg`,
    category: listing.category,
    description: listing.description,
  };
}

// Farmers' own listings first (without sold ones), then the sample crops.
export function buildCropList(listings, sampleCrops) {
  return [...listings.filter((l) => l.status !== 'Sold').map(listingToCrop), ...sampleCrops];
}

export function filterCrops(crops, { search = '', category = 'All' } = {}) {
  const term = search.toLowerCase();
  return crops.filter(
    (crop) =>
      crop.name.toLowerCase().includes(term) && (category === 'All' || crop.category === category)
  );
}
