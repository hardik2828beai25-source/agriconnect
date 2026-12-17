// Mini project — the whole dashboard, tested through the optimized app.
import { screen, within } from '@testing-library/react';
import App from '../../src/optimized/App';
import { getCard, renderWithProviders, seedListing } from '../../testing/test-utils';
import { countRenders } from '../../testing/render-counter';

jest.mock('../../src/components/MarketPriceTable', () =>
  require('../../testing/render-counter').countedModule(
    'MarketPriceTable', jest.requireActual('../../src/components/MarketPriceTable')));
jest.mock('../../src/components/CropCard', () =>
  require('../../testing/render-counter').countedModule(
    'CropCard', jest.requireActual('../../src/components/CropCard')));
jest.mock('../../src/components/StatCard', () =>
  require('../../testing/render-counter').countedModule(
    'StatCard', jest.requireActual('../../src/components/StatCard')));

async function open() {
  const view = renderWithProviders(<App />, { route: '/tested-dashboard' });
  await screen.findByRole('heading', { name: 'Market Dashboard' });
  await screen.findByLabelText('Search crops'); // the first panel has loaded
  return view;
}

const stat = (label) => screen.getByText(label).closest('.stat-card').querySelector('.stat-value').textContent;
const tableCrops = () => screen.getAllByRole('row').slice(1).map((row) => within(row).getAllByRole('cell')[0].textContent);

describe('summary cards', () => {
  test('are calculated from the real data', async () => {
    seedListing();
    await open();
    expect(stat('Crops on Sale')).toBe('7'); // 6 samples + 1 listing
    expect(stat('Prices Rising')).toBe('4 of 6');
    expect(stat('Items in Cart')).toBe('0');
    expect(stat('Wishlist')).toBe('0');
  });

  test('follow the cart and wishlist', async () => {
    const { user } = await open();
    await user.click(screen.getByRole('button', { name: 'Farm Products' }));
    await screen.findByRole('heading', { name: 'Hybrid Wheat Seeds' });
    const card = within(getCard('Hybrid Wheat Seeds'));

    await user.click(card.getByRole('button', { name: /Add to Cart/ }));
    await user.click(card.getByRole('button', { name: /Add More/ }));
    await user.click(card.getByRole('button', { name: 'Add to wishlist' }));

    expect(stat('Items in Cart')).toBe('2');
    expect(stat('Wishlist')).toBe('1');
    expect(screen.getByRole('button', { name: 'Open cart, 2 items' })).toBeInTheDocument();
  });
});

describe('mandi prices', () => {
  test('search, trend filter and sort work together', async () => {
    const { user } = await open();
    expect(tableCrops()).toHaveLength(6);

    await user.click(screen.getByRole('button', { name: 'Rising' }));
    await user.selectOptions(screen.getByLabelText('Sort prices'), 'price-desc');
    expect(tableCrops()).toEqual(['Cotton', 'Mustard', 'Rice', 'Wheat']);

    await user.type(screen.getByLabelText('Search prices'), 'punjab');
    expect(tableCrops()).toEqual(['Wheat']);
  });

  test('shows a message when nothing matches', async () => {
    const { user } = await open();
    await user.type(screen.getByLabelText('Search prices'), 'mango');
    expect(screen.getByText('No prices match your search.')).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });
});

describe('panels', () => {
  test('show one at a time', async () => {
    const { user } = await open();
    expect(screen.getByRole('heading', { name: 'Cotton' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Hybrid Wheat Seeds' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Farm Products' }));
    expect(await screen.findByRole('heading', { name: 'Hybrid Wheat Seeds' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Cotton' })).not.toBeInTheDocument();
  });

  test('crop search filters the cards', async () => {
    const { user } = await open();
    await user.type(screen.getByLabelText('Search crops'), 'rice');
    expect(screen.getByRole('heading', { name: 'Rice' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Cotton' })).not.toBeInTheDocument();
  });

  test('the activity tab shows recent activity', async () => {
    const { user } = await open();
    await user.click(screen.getByRole('button', { name: 'Recent Activity' }));
    expect(await screen.findByText('New crop listing added: Mustard')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Recent Activity' })).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('performance', () => {
  test('changing the cart does not re-render the price table or the crop cards', async () => {
    localStorage.setItem('agri-cart', JSON.stringify([{ id: 1, qty: 1 }]));
    const { user } = await open();
    await user.click(screen.getByRole('button', { name: /Open cart/ }));

    const renders = await countRenders(() =>
      user.click(screen.getByRole('button', { name: 'Add one more Hybrid Wheat Seeds' })));

    expect(stat('Items in Cart')).toBe('2');
    // Only the four summary cards ran again; no MarketPriceTable, no CropCard.
    expect(renders).toEqual({ StatCard: 4 });
  });
});
