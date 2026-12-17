import { memo, useState } from 'react';
import MarketPriceTable from '../../components/MarketPriceTable';
import { selectPrices } from '../utils/market';

const TRENDS = [
  { id: 'all', label: 'All' },
  { id: 'up', label: 'Rising' },
  { id: 'down', label: 'Falling' },
];

// Search, filter and sort controls around the existing MarketPriceTable.
// The state lives here, not in the dashboard, so typing re-renders this section
// only; memo() stops cart changes in the dashboard from re-rendering it.
const MarketWatch = memo(function MarketWatch({ prices }) {
  const [query, setQuery] = useState('');
  const [trend, setTrend] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const rows = selectPrices(prices, { query, trend, sortBy });

  return (
    <section className="market-watch" aria-labelledby="market-watch-title">
      <h3 id="market-watch-title">Mandi Prices</h3>

      <div className="market-watch-controls">
        <input
          type="search"
          className="search-input"
          aria-label="Search prices"
          placeholder="Search crop or market..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="category-filters" role="group" aria-label="Price trend">
          {TRENDS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`filter-chip ${trend === option.id ? 'is-active' : ''}`}
              aria-pressed={trend === option.id}
              onClick={() => setTrend(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <select
          className="market-watch-sort"
          aria-label="Sort prices"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Default order</option>
          <option value="price-desc">Price: high to low</option>
          <option value="price-asc">Price: low to high</option>
          <option value="change-desc">Biggest rise first</option>
        </select>
      </div>

      {rows.length > 0 ? (
        <MarketPriceTable prices={rows} />
      ) : (
        <p className="empty-state">No prices match your search.</p>
      )}
    </section>
  );
});

export default MarketWatch;
