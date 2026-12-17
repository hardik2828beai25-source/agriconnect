// Lecture 75 — unit tests for ProductCard.
//
// The same tests run against the original card and the memo() version from
// Lecture 77, to prove that optimizing it did not change what it does.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import OriginalProductCard from '../../src/components/ProductCard';
import ProductGrid from '../../src/optimized/components/ProductGrid';
import { ShopProvider } from '../../src/context/ShopContext';

const product = {
  id: 2, name: 'NPK Fertilizer 50kg', category: 'Nutrients', price: '₹1,200', rating: 4, image: '🧴',
};

const OptimizedProductCard = ({ product: item }) => <ProductGrid products={[item]} />;

describe.each([
  ['original', OriginalProductCard],
  ['optimized', OptimizedProductCard],
])('%s ProductCard', (_name, Card) => {
  const setup = (props = {}) => {
    const user = userEvent.setup();
    const view = render(<Card product={{ ...product, ...props }} />, { wrapper: ShopProvider });
    return { user, ...view };
  };

  test('shows the product', () => {
    setup();
    expect(screen.getByRole('heading', { name: 'NPK Fertilizer 50kg' })).toBeInTheDocument();
    expect(screen.getByText('Nutrients')).toBeInTheDocument();
    expect(screen.getByText('₹1,200')).toBeInTheDocument();
    expect(screen.getByText('🧴')).toBeInTheDocument();
  });

  test.each([[4, '⭐ 4.0'], [4.56, '⭐ 4.6'], [0, '⭐ 0.0']])('rating %d is shown as %s', (rating, text) => {
    setup({ rating });
    expect(screen.getByText(text)).toBeInTheDocument();
  });

  test('the cart button counts how many were added', async () => {
    const { user } = setup();
    const button = screen.getByRole('button', { name: /Add to Cart/ });

    await user.click(button);
    expect(button).toHaveTextContent('Add More (1 in cart)');
    await user.click(button);
    expect(button).toHaveTextContent('Add More (2 in cart)');
  });

  test('the heart adds to and removes from the wishlist', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add to wishlist', pressed: false }));

    const heart = screen.getByRole('button', { name: 'Remove from wishlist', pressed: true });
    expect(heart).toHaveTextContent('♥');

    await user.click(heart);
    expect(screen.getByRole('button', { name: 'Add to wishlist' })).toHaveTextContent('♡');
  });

  test('adding to the cart does not touch the wishlist', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: /Add to Cart/ }));
    expect(screen.getByRole('button', { name: 'Add to wishlist' })).toBeInTheDocument();
  });

  test('shows a quantity saved from an earlier visit', () => {
    localStorage.setItem('agri-cart', JSON.stringify([{ id: 2, qty: 5 }]));
    setup();
    expect(screen.getByRole('button', { name: 'Add More (5 in cart)' })).toBeInTheDocument();
  });
});

test('the original card explains itself when ShopProvider is missing', () => {
  jest.spyOn(console, 'error').mockImplementation(() => {}); // React also logs the error
  expect(() => render(<OriginalProductCard product={product} />)).toThrow(
    'useShop must be used inside <ShopProvider>'
  );
});
