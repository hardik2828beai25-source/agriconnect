import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { products } from '../data/mockData';
import './CartDrawer.css';

// Product prices are text like "₹850 / kg" or "₹1,200" — pull out the number.
function parsePrice(priceText) {
  const match = priceText.replace(/,/g, '').match(/\d+(\.\d+)?/);
  return match ? parseFloat(match[0]) : 0;
}

const formatMoney = (value) => value.toLocaleString('en-IN', { maximumFractionDigits: 2 });

// Side panel that slides in from the right when the cart icon is clicked.
// Shows the cart with the most recently added product first, with
// + (add one more) and − (remove one) buttons for every item.
function CartDrawer() {
  const { cart, isCartOpen, closeCart, addToCart, decreaseFromCart, removeFromCart, clearCart } = useShop();

  // Close with Escape, and stop the page behind from scrolling while open.
  useEffect(() => {
    if (!isCartOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeCart();
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  // cart is stored oldest -> newest, so reverse it to show the newest first.
  const items = [...cart]
    .reverse()
    .map((entry) => {
      const product = products.find((p) => p.id === entry.id);
      return product ? { product, qty: entry.qty, unit: parsePrice(product.price) } : null;
    })
    .filter(Boolean);

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = items.reduce((sum, item) => sum + item.unit * item.qty, 0);

  return (
    <div className="cart-overlay" onClick={closeCart}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-header">
          <h3>🛒 Your Cart {totalItems > 0 && <span className="cart-count">({totalItems})</span>}</h3>
          <button type="button" className="cart-close" onClick={closeCart} aria-label="Close cart">✕</button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p className="cart-empty-icon">🛒</p>
            <p>Your cart is empty.</p>
            <Link to="/products" className="btn btn-primary" onClick={closeCart}>Browse Products</Link>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {items.map(({ product, qty, unit }) => (
                <li key={product.id} className="cart-item">
                  <span className="cart-item-image" aria-hidden="true">{product.image}</span>
                  <div className="cart-item-info">
                    <p className="cart-item-name">{product.name}</p>
                    <p className="cart-item-price">{product.price}</p>
                    <div className="cart-qty">
                      <button
                        type="button"
                        onClick={() => decreaseFromCart(product.id)}
                        aria-label={`Reduce ${product.name}`}
                      >
                        −
                      </button>
                      <span aria-live="polite">{qty}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(product.id)}
                        aria-label={`Add one more ${product.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-side">
                    <p className="cart-item-total">₹{formatMoney(unit * qty)}</p>
                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remove ${product.name}`}
                    >
                      🗑 Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-footer">
              <div className="cart-total-row">
                <span>Total ({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
                <strong>₹{formatMoney(totalAmount)}</strong>
              </div>
              <Link to="/products" className="btn btn-secondary btn-block" onClick={closeCart}>
                + Add More Items
              </Link>
              <button type="button" className="cart-clear" onClick={clearCart}>Clear cart</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
