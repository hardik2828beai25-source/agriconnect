// Helpers for the dashboard's market price table. Prices in mockData.js are
// display text ("₹2,450/q", "-0.7%"), so sorting needs the number inside.

export function parsePrice(text) {
  const match = String(text).replace(/,/g, '').match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

export function parseChange(text) {
  const value = parseFloat(text);
  return Number.isNaN(value) ? 0 : value;
}

const SORTERS = {
  default: null,
  'price-desc': (a, b) => parsePrice(b.price) - parsePrice(a.price),
  'price-asc': (a, b) => parsePrice(a.price) - parsePrice(b.price),
  'change-desc': (a, b) => parseChange(b.change) - parseChange(a.change),
};

// Returns a new array; the input is never changed.
export function selectPrices(prices, { query = '', trend = 'all', sortBy = 'default' } = {}) {
  const term = query.trim().toLowerCase();
  const rows = prices.filter(
    (row) =>
      (trend === 'all' || row.trend === trend) &&
      (row.crop.toLowerCase().includes(term) || row.market.toLowerCase().includes(term))
  );
  const sorter = SORTERS[sortBy];
  return sorter ? rows.sort(sorter) : rows;
}

export const countRising = (prices) => prices.filter((row) => row.trend === 'up').length;
