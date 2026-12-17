import './ProductCard.css';
import { useShop } from '../context/ShopContext';

function ProductCard({ product }) {
  const { addToCart, toggleWishlist, getCartQty, isWishlisted } = useShop();

  const wishlisted = isWishlisted(product.id);
  const qtyInCart = getCartQty(product.id);

  return (
    <div className="card product-card">
      <div className="product-image">
        {/* Heart / wishlist button — top right of the image */}
        <button
          type="button"
          className={`product-wishlist ${wishlisted ? 'is-active' : ''}`}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wishlisted}
          onClick={() => toggleWishlist(product.id)}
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
            onClick={() => addToCart(product.id)}
          >
            {qtyInCart > 0 ? `Add More (${qtyInCart} in cart)` : '🛒 Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
