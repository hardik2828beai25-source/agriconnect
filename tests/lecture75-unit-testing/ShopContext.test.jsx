// Lecture 75 — unit tests for the cart and wishlist logic, without any UI.
import { act, renderHook } from '@testing-library/react';
import { ShopProvider, useShop } from '../../src/context/ShopContext';

const setup = () => renderHook(() => useShop(), { wrapper: ShopProvider }).result;

test('starts empty and closed', () => {
  const shop = setup();
  expect(shop.current).toMatchObject({ cart: [], wishlist: [], cartCount: 0, wishlistCount: 0, isCartOpen: false });
});

test('adding the same product twice raises its quantity', () => {
  const shop = setup();
  act(() => {
    shop.current.addToCart(1);
    shop.current.addToCart(1);
    shop.current.addToCart(2);
  });
  expect(shop.current.cart).toEqual([{ id: 1, qty: 2 }, { id: 2, qty: 1 }]);
  expect(shop.current.cartCount).toBe(3);
});

test('decreasing the last one removes the product', () => {
  const shop = setup();
  act(() => { shop.current.addToCart(1); shop.current.addToCart(1); });

  act(() => shop.current.decreaseFromCart(1));
  expect(shop.current.getCartQty(1)).toBe(1);

  act(() => shop.current.decreaseFromCart(1));
  expect(shop.current.cart).toEqual([]);
});

test('decreasing or removing a product that is not in the cart does nothing', () => {
  const shop = setup();
  act(() => shop.current.addToCart(1));
  act(() => { shop.current.decreaseFromCart(99); shop.current.removeFromCart(99); });
  expect(shop.current.cart).toEqual([{ id: 1, qty: 1 }]);
});

test('clearing the cart keeps the wishlist', () => {
  const shop = setup();
  act(() => { shop.current.addToCart(1); shop.current.toggleWishlist(2); });
  act(() => shop.current.clearCart());
  expect(shop.current.cartCount).toBe(0);
  expect(shop.current.isWishlisted(2)).toBe(true);
});

test('saves to localStorage and loads it again', () => {
  const shop = setup();
  act(() => shop.current.addToCart(7));
  expect(JSON.parse(localStorage.getItem('agri-cart'))).toEqual([{ id: 7, qty: 1 }]);
  expect(setup().current.getCartQty(7)).toBe(1);
});

test('broken saved data gives an empty cart instead of a crash', () => {
  localStorage.setItem('agri-cart', '{not json');
  expect(setup().current.cart).toEqual([]);
});
