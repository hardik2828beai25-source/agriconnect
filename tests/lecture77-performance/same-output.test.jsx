// Lecture 77 — the optimized pages must produce exactly the same HTML as the
// originals, before and after using them.
import { screen } from '@testing-library/react';
import { renderWithProviders, seedListing } from '../../testing/test-utils';
import OriginalProducts from '../../src/pages/Products';
import OriginalMarketplace from '../../src/pages/Marketplace';
import OptimizedProducts from '../../src/optimized/pages/Products';
import OptimizedMarketplace from '../../src/optimized/pages/Marketplace';

async function htmlAfter(Page, actions) {
  localStorage.clear();
  seedListing();
  const { user, container, unmount } = renderWithProviders(<Page />);
  const snapshots = [container.innerHTML];
  for (const action of actions) {
    await action(user);
    snapshots.push(container.innerHTML);
  }
  unmount();
  return snapshots;
}

test('Products', async () => {
  const actions = [
    (user) => user.click(screen.getAllByRole('button', { name: /Add to Cart/ })[2]),
    (user) => user.click(screen.getAllByRole('button', { name: 'Add to wishlist' })[0]),
    (user) => user.click(screen.getByRole('button', { name: 'Seeds' })),
  ];
  const original = await htmlAfter(OriginalProducts, actions);
  expect(new Set(original).size).toBe(4); // each action really changed the page
  expect(await htmlAfter(OptimizedProducts, actions)).toEqual(original);
});

test('Marketplace', async () => {
  const actions = [
    (user) => user.type(screen.getByPlaceholderText(/Search crops/), 'to'),
    (user) => user.click(screen.getByRole('button', { name: 'Vegetables' })),
    (user) => user.type(screen.getByPlaceholderText(/Search crops/), 'zzz'),
  ];
  const original = await htmlAfter(OriginalMarketplace, actions);
  expect(new Set(original).size).toBe(4);
  expect(await htmlAfter(OptimizedMarketplace, actions)).toEqual(original);
});
