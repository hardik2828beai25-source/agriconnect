import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products, productCategories } from '../data/mockData';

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

        {/* Simple category buttons — built with .map() over productCategories */}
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

        <div className="grid grid-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;
