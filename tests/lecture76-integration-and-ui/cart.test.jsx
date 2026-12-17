// Lecture 76 — ProductCard, Navbar and CartDrawer share one cart.
import { screen, within } from '@testing-library/react';
import { getCard, renderWithProviders } from '../../testing/test-utils';
import { apps } from './apps';

describe.each(apps)('%s: cart', (_name, App) => {
  const open = async () => {
    const view = renderWithProviders(<App />, { route: '/products' });
    await screen.findByRole('heading', { name: 'Seeds, tools, and equipment' });
    return view;
  };
  const add = (user, name) =>
    user.click(within(getCard(name)).getByRole('button', { name: /Add to Cart|Add More/ }));
  const openCart = async (user) => {
    await user.click(screen.getByRole('button', { name: /Open cart/ }));
    return within(screen.getByRole('dialog', { name: 'Your cart' }));
  };

  test('adds products, updates the navbar and calculates the total', async () => {
    const { user } = await open();
    await add(user, 'Hybrid Wheat Seeds');  // ₹850
    await add(user, 'NPK Fertilizer 50kg'); // ₹1,200
    await add(user, 'NPK Fertilizer 50kg');
    expect(screen.getByRole('button', { name: 'Open cart, 3 items' })).toBeInTheDocument();

    const cart = await openCart(user);
    expect(cart.getByText('Total (3 items)')).toBeInTheDocument();
    expect(cart.getByText('₹3,250')).toBeInTheDocument();
    // Newest product first
    expect(cart.getAllByRole('listitem')[0]).toHaveTextContent('NPK Fertilizer 50kg');
  });

  test('changing the quantity in the cart updates the product card behind it', async () => {
    const { user } = await open();
    await add(user, 'Hybrid Wheat Seeds');
    const cart = await openCart(user);

    await user.click(cart.getByRole('button', { name: 'Add one more Hybrid Wheat Seeds' }));
    expect(getCard('Hybrid Wheat Seeds')).toHaveTextContent('Add More (2 in cart)');

    await user.click(cart.getByRole('button', { name: 'Reduce Hybrid Wheat Seeds' }));
    await user.click(cart.getByRole('button', { name: 'Reduce Hybrid Wheat Seeds' }));
    expect(cart.getByText('Your cart is empty.')).toBeInTheDocument();
    expect(getCard('Hybrid Wheat Seeds')).toHaveTextContent('Add to Cart');
  });

  test('remove and clear', async () => {
    const { user } = await open();
    await add(user, 'Hybrid Wheat Seeds');
    await add(user, 'Hand Hoe (Khurpi)');
    const cart = await openCart(user);

    await user.click(cart.getByRole('button', { name: 'Remove Hybrid Wheat Seeds' }));
    expect(cart.getAllByRole('listitem')).toHaveLength(1);

    await user.click(cart.getByRole('button', { name: 'Clear cart' }));
    expect(cart.getByText('Your cart is empty.')).toBeInTheDocument();
  });

  test('the category filter keeps what is in the cart', async () => {
    const { user } = await open();
    await add(user, 'Manual Seed Drill');
    await user.click(screen.getByRole('button', { name: 'Sprayers' }));
    expect(screen.queryByRole('heading', { name: 'Manual Seed Drill' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(getCard('Manual Seed Drill')).toHaveTextContent('1 in cart');
  });

  test('cart and wishlist survive a page refresh', async () => {
    const first = await open();
    await add(first.user, 'Hybrid Wheat Seeds');
    await first.user.click(within(getCard('Hybrid Wheat Seeds')).getByRole('button', { name: 'Add to wishlist' }));
    first.unmount();

    await open();
    expect(screen.getByRole('button', { name: 'Open cart, 1 items' })).toBeInTheDocument();
    expect(screen.getByTitle('Wishlist')).toHaveTextContent('1');
  });
});
