// Lecture 77 — measures how many cards re-render, before and after.
import { screen, within } from '@testing-library/react';
import { getCard, renderWithProviders, seedListing } from '../../testing/test-utils';
import { countRenders } from '../../testing/render-counter';
import OriginalProducts from '../../src/pages/Products';
import OriginalMarketplace from '../../src/pages/Marketplace';
import OptimizedProducts from '../../src/optimized/pages/Products';
import OptimizedMarketplace from '../../src/optimized/pages/Marketplace';
import Navbar from '../../src/components/Navbar';

// Replace the cards with versions that count their own renders.
jest.mock('../../src/components/ProductCard', () =>
  require('../../testing/render-counter').countedModule(
    'ProductCard', jest.requireActual('../../src/components/ProductCard')));
jest.mock('../../src/optimized/components/ProductCard', () =>
  require('../../testing/render-counter').countedModule(
    'ProductCard', jest.requireActual('../../src/optimized/components/ProductCard')));
jest.mock('../../src/components/CropCard', () =>
  require('../../testing/render-counter').countedModule(
    'CropCard', jest.requireActual('../../src/components/CropCard')));

describe('Products page (14 cards)', () => {
  const setup = async (Page) => {
    let view;
    const firstRender = await countRenders(() => {
      view = renderWithProviders(<><Navbar /><Page /></>);
    });
    expect(firstRender).toEqual({ ProductCard: 14 }); // proves that the counter works
    return view.user;
  };
  const addWheatSeeds = (user) =>
    user.click(within(getCard('Hybrid Wheat Seeds')).getByRole('button', { name: /Add to Cart/ }));
  const openCart = (user) => user.click(screen.getByRole('button', { name: /Open cart/ }));

  test('original: every cart change re-renders all 14 cards', async () => {
    const user = await setup(OriginalProducts);
    expect(await countRenders(() => addWheatSeeds(user))).toEqual({ ProductCard: 14 });
    expect(await countRenders(() => openCart(user))).toEqual({ ProductCard: 14 });
  });

  test('optimized: only the changed card re-renders, and none when the cart opens', async () => {
    const user = await setup(OptimizedProducts);
    expect(await countRenders(() => addWheatSeeds(user))).toEqual({ ProductCard: 1 });
    expect(await countRenders(() => openCart(user))).toEqual({});
  });
});

describe('Marketplace search (6 sample crops + 1 farmer listing)', () => {
  // "t" leaves four cards on screen: Tomato, Wheat, Cotton and Mustard.
  const typeT = (user) => user.type(screen.getByPlaceholderText(/Search crops/), 't');
  const expectFourCards = () => expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4);
  beforeEach(() => seedListing());

  test('original: every visible card re-renders on a key press', async () => {
    const { user } = renderWithProviders(<OriginalMarketplace />);
    expect(await countRenders(() => typeT(user))).toEqual({ CropCard: 4 });
    expectFourCards();
  });

  test('optimized: no card re-renders, not even the farmer listing', async () => {
    const { user } = renderWithProviders(<OptimizedMarketplace />);
    expect(await countRenders(() => typeT(user))).toEqual({});
    expectFourCards();
  });
});
