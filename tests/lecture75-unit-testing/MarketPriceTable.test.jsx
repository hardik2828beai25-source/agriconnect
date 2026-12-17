// Lecture 75 — unit tests for MarketPriceTable.
import { render, screen, within } from '@testing-library/react';
import MarketPriceTable from '../../src/components/MarketPriceTable';
import { marketPrices } from '../../src/data/mockData';

const bodyRows = () => screen.getAllByRole('row').slice(1); // without the header row
const cellTexts = (row) => within(row).getAllByRole('cell').map((cell) => cell.textContent);

test('has the four column headings in order', () => {
  render(<MarketPriceTable prices={marketPrices} />);
  expect(screen.getAllByRole('columnheader').map((th) => th.textContent)).toEqual([
    'Crop', 'Market', 'Price', 'Change',
  ]);
});

test('shows one row per price, in the order given', () => {
  render(<MarketPriceTable prices={marketPrices} />);

  expect(bodyRows()).toHaveLength(marketPrices.length);
  expect(cellTexts(bodyRows()[0])).toEqual(['Wheat', 'Punjab Mandi', '₹2,450/q', '▲ +2.4%']);
  expect(cellTexts(bodyRows()[2])).toEqual(['Maize', 'Punjab Mandi', '₹2,200/q', '▼ -0.7%']);
});

test.each([
  ['up', '▲ +1%', 'badge-up'],
  ['down', '▼ +1%', 'badge-down'],
  // Current behaviour: the table has no "unchanged" style, so every trend
  // other than "up" is drawn as falling.
  ['stable', '▼ +1%', 'badge-down'],
])('trend "%s" is shown as "%s"', (trend, text, className) => {
  render(<MarketPriceTable prices={[{ id: 1, crop: 'Wheat', market: 'M', price: '₹1', change: '+1%', trend }]} />);
  expect(screen.getByText(text)).toHaveClass(className);
});

test('an empty list shows the headings and no rows', () => {
  render(<MarketPriceTable prices={[]} />);
  expect(screen.getAllByRole('columnheader')).toHaveLength(4);
  expect(bodyRows()).toHaveLength(0);
});

test('updates when new prices arrive', () => {
  const { rerender } = render(<MarketPriceTable prices={marketPrices} />);
  rerender(<MarketPriceTable prices={[{ ...marketPrices[0], price: '₹2,500/q' }]} />);

  expect(bodyRows()).toHaveLength(1);
  expect(screen.getByText('₹2,500/q')).toBeInTheDocument();
  expect(screen.queryByText('₹2,450/q')).not.toBeInTheDocument();
});
