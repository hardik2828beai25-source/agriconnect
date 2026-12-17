import { memo } from 'react';
import '../../components/ProductCard.css';

// Lecture 77 — React.memo().
//
// The original ProductCard calls useShop(). A component that reads a context
// re-renders whenever that context changes, and memo() cannot stop it — so
// wrapping the original would do nothing. This version gets its data as props
// instead. Adding one product changes the props of one card only, and memo()
// skips the other 13. The markup is identical to the original.
const ProductCard = memo(function ProductCard({
  product,
  qtyInCart,
  wishlisted,
  onAddToCart,
  onToggleWishlist,
}) {
  return (
    <div className="card product-card">
      <div className="product-image">
        <button
          type="button"
          className={`product-wishlist ${wishlisted ? 'is-active' : ''}`}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wishlisted}
          onClick={() => onToggleWishlist(product.id)}
        >
          {wishlisted ? '♥' : '♡'}
        </button>
        {product.image}
      </div>
      <div className="product-body">
        <span className="badge badge-active">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="product-rating">⭐ {product.rating.toFixed(1)}</p>
        <div className="product-price-row">
          <span className="product-price">{product.price}</span>
        </div>
        <div className="product-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm product-cart-btn"
            onClick={() => onAddToCart(product.id)}
          >
            {qtyInCart > 0 ? `Add More (${qtyInCart} in cart)` : '🛒 Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
});

export default ProductCard;
