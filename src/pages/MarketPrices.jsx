import MarketPriceTable from '../components/MarketPriceTable';
import { marketPrices } from '../data/mockData';

function MarketPrices() {
  return (
    <div className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Market Prices</span>
          <h2 className="section-title">Today's mandi rates</h2>
          <p className="section-sub">
            Sample pricing data for demonstration — helps farmers gauge a fair price at a glance.
          </p>
        </div>
        <MarketPriceTable prices={marketPrices} />
      </div>
    </div>
  );
}

export default MarketPrices;
