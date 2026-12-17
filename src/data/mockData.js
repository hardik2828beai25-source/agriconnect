// ===================================================================
// mockData.js
// This file holds ALL the fake/static data used across AgriConnect.
// In a real product this would come from a backend API. For this
// frontend-only prototype, we keep it here so components stay simple
// and just receive data through props.
// ===================================================================

// Used on the Home page to build the FeatureCard grid
export const features = [
  {
    icon: '🌾',
    title: 'Crop Marketplace',
    description: 'Farmers list crops directly. Buyers browse fresh listings with price and quantity, no middleman markup.',
    link: '/marketplace',
    linkText: 'Browse Marketplace',
  },
  {
    icon: '📈',
    title: 'Market Prices',
    description: 'Live-style mandi price tracking across crops and markets, so farmers know what a fair price looks like.',
    link: '/market-prices',
    linkText: 'Check Prices',
  },
  {
    icon: '🌦️',
    title: 'Weather Information',
    description: 'Localized forecasts built for field decisions — sowing, spraying, and harvest timing.',
    link: '/weather',
    linkText: 'View Weather',
  },
  {
    icon: '📚',
    title: 'Crop Knowledge',
    description: 'Growing guides covering season, soil, and care for the crops grown most across our markets.',
    link: '/crop-knowledge',
    linkText: 'Explore Guides',
  },
  {
    icon: '🛒',
    title: 'Agricultural Products',
    description: 'Seeds, tools, and equipment sourced from trusted suppliers, browsable by category.',
    link: '/products',
    linkText: 'Shop Products',
  },
  {
    icon: '🤝',
    title: 'Connect with Buyers',
    description: 'A direct line between farmers and buyers, cutting out unnecessary layers in the supply chain.',
    link: '/marketplace',
    linkText: 'Get Connected',
  },
];

// Marketplace wala code
export const crops = [
  {
    id: 1,
    name: 'Wheat',
    image: '🌾',
    farmer: 'Raj Kumar',
    location: 'Punjab',
    quantity: '500 kg',
    price: '₹2,450 / quintal',
    category: 'Grains',
    description: 'Premium hard wheat, harvested this season, cleaned and ready for milling.',
  },
  {
    id: 2,
    name: 'Rice',
    image: '🌾',
    farmer: 'Suresh Patel',
    location: 'Haryana',
    quantity: '800 kg',
    price: '₹3,200 / quintal',
    category: 'Grains',
    description: 'Basmati rice, long grain, aged for aroma and consistent cooking texture.',
  },
  {
    id: 3,
    name: 'Maize',
    image: '🌽',
    farmer: 'Amit Singh',
    location: 'Punjab',
    quantity: '600 kg',
    price: '₹2,200 / quintal',
    category: 'Grains',
    description: 'Yellow maize suited for both feed and food processing, moisture tested.',
  },
  {
    id: 4,
    name: 'Cotton',
    image: '☁️',
    farmer: 'Vikram Yadav',
    location: 'Haryana',
    quantity: '300 kg',
    price: '₹7,100 / quintal',
    category: 'Cash Crops',
    description: 'Long-staple cotton, hand-picked, graded for spinning mills.',
  },
  {
    id: 5,
    name: 'Sugarcane',
    image: '🎋',
    farmer: 'Manoj Sharma',
    location: 'Punjab',
    quantity: '1200 kg',
    price: '₹380 / quintal',
    category: 'Cash Crops',
    description: 'High-sucrose sugarcane, freshly cut, ready for immediate delivery.',
  },
  {
    id: 6,
    name: 'Mustard',
    image: '🌼',
    farmer: 'Deepak Verma',
    location: 'Haryana',
    quantity: '250 kg',
    price: '₹5,650 / quintal',
    category: 'Oilseeds',
    description: 'Yellow mustard seed with high oil content, sun-dried and stored dry.',
  },
];

// Used on Market Prices page
export const marketPrices = [
  { id: 1, crop: 'Wheat', market: 'Punjab Mandi', price: '₹2,450/q', change: '+2.4%', trend: 'up' },
  { id: 2, crop: 'Rice', market: 'Haryana Mandi', price: '₹3,200/q', change: '+1.8%', trend: 'up' },
  { id: 3, crop: 'Maize', market: 'Punjab Mandi', price: '₹2,200/q', change: '-0.7%', trend: 'down' },
  { id: 4, crop: 'Cotton', market: 'Haryana Mandi', price: '₹7,100/q', change: '+3.1%', trend: 'up' },
  { id: 5, crop: 'Sugarcane', market: 'Punjab Mandi', price: '₹380/q', change: '-1.2%', trend: 'down' },
  { id: 6, crop: 'Mustard', market: 'Haryana Mandi', price: '₹5,650/q', change: '+0.9%', trend: 'up' },
];

// Used on Weather page — today's snapshot
export const weatherToday = {
  location: 'Punjab',
  temp: 28,
  condition: 'Partly Cloudy',
  humidity: 65,
  wind: 12,
  rainChance: 30,
};

// Used on Weather page — 5 day forecast strip
export const weatherForecast = [
  { day: 'Mon', temp: 28, condition: 'Partly Cloudy', icon: '⛅' },
  { day: 'Tue', temp: 30, condition: 'Sunny', icon: '☀️' },
  { day: 'Wed', temp: 27, condition: 'Light Rain', icon: '🌦️' },
  { day: 'Thu', temp: 26, condition: 'Rain', icon: '🌧️' },
  { day: 'Fri', temp: 29, condition: 'Sunny', icon: '☀️' },
];

// Used on Crop Knowledge page
export const cropGuides = [
  {
    id: 1,
    name: 'Wheat',
    image: '🌾',
    season: 'Rabi (Oct – Mar)',
    description: 'Grows best in cool weather with moderate irrigation. Needs well-drained loamy soil.',
  },
  {
    id: 2,
    name: 'Rice',
    image: '🌾',
    season: 'Kharif (Jun – Nov)',
    description: 'Needs standing water for most of its growth cycle. Thrives in clayey, water-retentive soil.',
  },
  {
    id: 3,
    name: 'Maize',
    image: '🌽',
    season: 'Kharif & Rabi',
    description: 'Adaptable crop that grows across seasons. Needs good drainage and moderate rainfall.',
  },
  {
    id: 4,
    name: 'Cotton',
    image: '☁️',
    season: 'Kharif (Apr – Oct)',
    description: 'Needs a long frost-free period and moderate rainfall with a dry spell before picking.',
  },
  {
    id: 5,
    name: 'Sugarcane',
    image: '🎋',
    season: 'Year-round (12–18 mo)',
    description: 'A long-duration crop needing consistent water and warm temperatures throughout growth.',
  },
];

// Used on Products page — circular category grid (like a shop-by-category strip)
export const productCategories = [
  { id: 1, name: 'Sprayers', icon: '🎒', color: '#f4d9a0' },
  { id: 2, name: 'Insecticides', icon: '🐛', color: '#a8dcd9' },
  { id: 3, name: 'Herbicides', icon: '🌿', color: '#f5b45c' },
  { id: 4, name: 'Nutrients', icon: '🧴', color: '#f5b8c8' },
  { id: 5, name: 'Fungicides', icon: '🧪', color: '#9fd8e6' },
  { id: 6, name: 'Seeds', icon: '🌱', color: '#c9a8e0' },
  { id: 7, name: 'Farming Tools', icon: '🛠️', color: '#a8d99a' },
  { id: 8, name: 'Irrigation Equipment', icon: '💧', color: '#f7c39a' },
];

// Used on Products page
export const products = [
  { id: 1, name: 'Hybrid Wheat Seeds', category: 'Seeds', price: '₹850 / kg', rating: 4.5, image: '🌱' },
  { id: 2, name: 'NPK Fertilizer 50kg', category: 'Nutrients', price: '₹1,200', rating: 4.3, image: '🧴' },
  { id: 3, name: 'Manual Seed Drill', category: 'Farming Tools', price: '₹4,500', rating: 4.6, image: '🛠️' },
  { id: 4, name: 'Knapsack Sprayer 16L', category: 'Sprayers', price: '₹2,100', rating: 4.2, image: '🎒' },
  { id: 5, name: 'Drip Irrigation Kit', category: 'Irrigation Equipment', price: '₹6,800', rating: 4.7, image: '💧' },
  { id: 6, name: 'Organic Compost 25kg', category: 'Nutrients', price: '₹650', rating: 4.4, image: '🧴' },
  { id: 7, name: 'Hand Hoe (Khurpi)', category: 'Farming Tools', price: '₹250', rating: 4.1, image: '🛠️' },
  { id: 8, name: 'Power Sprayer 20L', category: 'Sprayers', price: '₹5,400', rating: 4.5, image: '🎒' },
  { id: 9, name: 'Chlorpyrifos 20% EC', category: 'Insecticides', price: '₹480', rating: 4.2, image: '🐛' },
  { id: 10, name: 'Imidacloprid 17.8% SL', category: 'Insecticides', price: '₹520', rating: 4.3, image: '🐛' },
  { id: 11, name: 'Glyphosate 41% SL', category: 'Herbicides', price: '₹610', rating: 4.1, image: '🌿' },
  { id: 12, name: 'Pendimethalin 30% EC', category: 'Herbicides', price: '₹560', rating: 4.0, image: '🌿' },
  { id: 13, name: 'Mancozeb 75% WP', category: 'Fungicides', price: '₹390', rating: 4.4, image: '🧪' },
  { id: 14, name: 'Carbendazim 50% WP', category: 'Fungicides', price: '₹410', rating: 4.2, image: '🧪' },
];

// Used on Dashboard page — top stat cards
export const dashboardStats = [
  { id: 1, label: 'Total Listings', value: 12, icon: '📋' },
  { id: 2, label: 'Active Crops', value: 8, icon: '🌱' },
  { id: 3, label: 'Potential Buyers', value: 24, icon: '🤝' },
];

// Used on Dashboard page — "My Crop Listings"
export const myListings = [
  { id: 1, crop: 'Wheat', quantity: '500 kg', price: '₹2,450/q', status: 'Active' },
  { id: 2, crop: 'Maize', quantity: '600 kg', price: '₹2,200/q', status: 'Active' },
  { id: 3, crop: 'Cotton', quantity: '300 kg', price: '₹7,100/q', status: 'Pending' },
  { id: 4, crop: 'Mustard', quantity: '250 kg', price: '₹5,650/q', status: 'Sold' },
];

// Used on Dashboard page — "Recent Activity"
export const recentActivity = [
  { id: 1, text: 'Buyer viewed your Wheat listing', time: '2 hours ago', icon: '👀' },
  { id: 2, text: 'New crop listing added: Mustard', time: '1 day ago', icon: '➕' },
  { id: 3, text: 'Market price updated for Cotton', time: '1 day ago', icon: '📈' },
  { id: 4, text: 'Buyer contacted you about Maize', time: '2 days ago', icon: '💬' },
];

// Used on Govt Schemes page — represents direct farmer-to-government connect
export const govtSchemes = [
  {
    id: 1,
    name: 'PM-KISAN',
    icon: '💰',
    benefit: '₹6,000 / year direct income support',
    description: 'Direct cash transfer to eligible farmer families in three equal installments.',
  },
  {
    id: 2,
    name: 'Minimum Support Price (MSP)',
    icon: '📊',
    benefit: 'Guaranteed floor price on crops',
    description: 'Government-assured price so farmers are protected from distress selling.',
  },
  {
    id: 3,
    name: 'Pradhan Mantri Fasal Bima Yojana',
    icon: '🛡️',
    benefit: 'Crop insurance against loss',
    description: 'Covers losses from natural calamities, pests, and disease at low premium.',
  },
  {
    id: 4,
    name: 'Kisan Credit Card',
    icon: '💳',
    benefit: 'Low-interest farm credit',
    description: 'Easy access to short-term loans for seeds, fertilizer, and equipment.',
  },
  {
    id: 5,
    name: 'Soil Health Card Scheme',
    icon: '🧾',
    benefit: 'Free soil testing & advice',
    description: 'Helps farmers apply the right nutrients based on their own soil report.',
  },
  {
    id: 6,
    name: 'e-NAM (National Agriculture Market)',
    icon: '🌐',
    benefit: 'Online mandi access',
    description: 'Connects farmers to buyers across India through a unified online market.',
  },
];

// Used on Home page — "Direct Connect" highlight section
export const directConnectPoints = [
  {
    icon: '🚫',
    title: 'No Middlemen',
    description: 'Farmers list crops themselves. Buyers browse and contact them directly — no commission agents in between.',
  },
  {
    icon: '🤝',
    title: 'Direct to Buyer',
    description: 'Send a connection request straight from a crop listing. The farmer gets it directly, not through a broker.',
  },
  {
    icon: '🏛️',
    title: 'Direct to Government',
    description: 'Browse government schemes, subsidies, and support programs farmers can access on their own.',
  },
];

// Used on About page
export const aboutStats = [
  { id: 1, value: '500+', label: 'Farmers' },
  { id: 2, value: '1000+', label: 'Crop Listings' },
  { id: 3, value: '50+', label: 'Markets' },
  { id: 4, value: '20+', label: 'Crop Guides' },
];
