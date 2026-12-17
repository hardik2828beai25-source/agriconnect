import { products } from '../../data/mockData';
import ProductGrid from '../components/ProductGrid';

function ProductsPanel() {
  return <ProductGrid products={products} />;
}

export default ProductsPanel;
