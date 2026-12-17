import { lazy, Suspense, useDeferredValue, useMemo, useState } from 'react';
import StatCard from '../../components/StatCard';
import { useListings } from '../../context/ListingsContext';
import { useShop } from '../../context/ShopContext';
import { crops as sampleCrops, marketPrices } from '../../data/mockData';
import ChunkErrorBoundary from '../components/ChunkErrorBoundary';
import PageLoader from '../components/PageLoader';
import { buildCropList } from '../utils/crops';
import { countRising } from '../utils/market';
import CropsPanel from './CropsPanel';
import MarketWatch from './MarketWatch';
import './TestedDashboard.css';

// Downloaded when their tab is first opened. CropsPanel is a normal import: it
// is the tab shown first, so making it lazy would only delay it.
const ProductsPanel = lazy(() => import('./ProductsPanel'));
const ActivityPanel = lazy(() => import('./ActivityPanel'));

const TABS = [
  { id: 'crops', label: 'Crop Listings' },
  { id: 'products', label: 'Farm Products' },
  { id: 'activity', label: 'Recent Activity' },
];

const RISING_MARKETS = countRising(marketPrices);

// Mini project: the marketplace, mandi prices, products and activity on one
// page, built from the existing AgriConnect components and contexts.
//
// This component reads the cart, so it re-renders on every cart change.
// MarketWatch and CropsPanel are memo() components and `crops` keeps its
// identity through useMemo(), so neither of them re-renders with it.
function TestedDashboard() {
  const [activeTab, setActiveTab] = useState('crops');
  // The tab button reacts at once; the old panel stays until the new one has
  // been downloaded, so there is no loader flash.
  const visibleTab = useDeferredValue(activeTab);
  const { allListings } = useListings();
  const { cartCount, wishlistCount } = useShop();
  const crops = useMemo(() => buildCropList(allListings, sampleCrops), [allListings]);

  return (
    <div className="section">
      <div className="container">
        <div className="dashboard-header">
          <h2 className="section-title">Market Dashboard</h2>
          <p className="section-sub">Prices, crops and farm products in one place. Sample data.</p>
        </div>

        <div className="grid grid-4 dashboard-stats">
          <StatCard icon="🌾" label="Crops on Sale" value={crops.length} />
          <StatCard icon="📈" label="Prices Rising" value={`${RISING_MARKETS} of ${marketPrices.length}`} />
          <StatCard icon="🛒" label="Items in Cart" value={cartCount} />
          <StatCard icon="♥" label="Wishlist" value={wishlistCount} />
        </div>

        <MarketWatch prices={marketPrices} />

        <div className="dashboard-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`dashboard-tab ${activeTab === tab.id ? 'is-active' : ''}`}
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div aria-busy={visibleTab !== activeTab}>
          <ChunkErrorBoundary resetKey={visibleTab}>
            <Suspense fallback={<PageLoader label="Loading panel..." compact />}>
              {visibleTab === 'crops' && <CropsPanel crops={crops} />}
              {visibleTab === 'products' && <ProductsPanel />}
              {visibleTab === 'activity' && <ActivityPanel />}
            </Suspense>
          </ChunkErrorBoundary>
        </div>
      </div>
    </div>
  );
}

export default TestedDashboard;
