import { useState } from 'react';
import { products, productCategories } from '../../data/mockData';
import ProductGrid from '../components/ProductGrid';

// Optimized copy of src/pages/Products.jsx — same markup, same behaviour. The
// cart and wishlist are read inside ProductGrid, so a cart change no longer
// reaches this page or most of its cards.
function Products() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <div className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Agricultural Products</span>
          <h2 className="section-title">Seeds, tools, and equipment</h2>
          <p className="section-sub">Browse by category. Mock catalog for prototype purposes.</p>
        </div>

        <div className="category-filters center-filters">
          <button
            className={`filter-chip ${activeCategory === 'All' ? 'is-active' : ''}`}
            onClick={() => setActiveCategory('All')}
          >
            All
          </button>
          {productCategories.map((category) => (
            <button
              key={category.id}
              className={`filter-chip ${activeCategory === category.name ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category.name)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <ProductGrid products={filteredProducts} />
      </div>
    </div>
  );
}

export default Products;
