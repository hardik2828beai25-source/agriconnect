import { useShop } from '../../context/ShopContext';
import { useStableCallback } from '../hooks/useStableCallback';
import ProductCard from './ProductCard';

// The only component on the page that reads ShopContext. It passes each card
// plain values plus two handlers that keep the same identity between renders.
function ProductGrid({ products }) {
  const { addToCart, toggleWishlist, getCartQty, isWishlisted } = useShop();
  const handleAddToCart = useStableCallback(addToCart);
  const handleToggleWishlist = useStableCallback(toggleWishlist);

  return (
    <div className="grid grid-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          qtyInCart={getCartQty(product.id)}
          wishlisted={isWishlisted(product.id)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
