import { createContext, useContext, useEffect, useState } from 'react';

// Holds the cart and wishlist for the whole app so any component
// (ProductCard, Navbar, future Cart page) can read and update them.
// Data is saved in localStorage so it survives a page refresh.
const ShopContext = createContext(null);

function loadFromStorage(key) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function ShopProvider({ children }) {
  // cart: [{ id, qty }]   wishlist: [id, id, ...]
  const [cart, setCart] = useState(() => loadFromStorage('agri-cart'));
  const [wishlist, setWishlist] = useState(() => loadFromStorage('agri-wishlist'));
  // Whether the cart side panel is open (not saved — it always starts closed).
  const [isCartOpen, setIsCartOpen] = useState(false);
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  useEffect(() => {
    localStorage.setItem('agri-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('agri-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (productId) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === productId);
      if (existing) {
        return prev.map((item) =>
          item.id === productId ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { id: productId, qty: 1 }];
    });
  };

  // Reduce an item by one. When it reaches 0 it is removed from the cart.
  const decreaseFromCart = (productId) => {
    setCart((prev) =>
      prev.flatMap((item) => {
        if (item.id !== productId) return [item];
        return item.qty > 1 ? [{ ...item, qty: item.qty - 1 }] : [];
      })
    );
  };

  const clearCart = () => setCart([]);

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const getCartQty = (productId) =>
    cart.find((item) => item.id === productId)?.qty || 0;

  const isWishlisted = (productId) => wishlist.includes(productId);

  const cartCount = cart.reduce((total, item) => total + item.qty, 0);
  const wishlistCount = wishlist.length;

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        decreaseFromCart,
        clearCart,
        isCartOpen,
        openCart,
        closeCart,
        toggleWishlist,
        getCartQty,
        isWishlisted,
        cartCount,
        wishlistCount,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShop must be used inside <ShopProvider>');
  return context;
}
