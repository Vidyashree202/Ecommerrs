
import React from 'react';
import { MOCK_PRODUCTS } from '../constants';
import ProductCard from './ProductCard';

interface FeaturedProductsProps {
  onNavigateToProduct?: (id: string) => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onNavigateToProduct }) => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Featured Selections</h2>
          <p className="text-gray-500 font-light">The most loved pieces by our community, blending aesthetics and utility.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {MOCK_PRODUCTS.slice(0, 4).map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onNavigate={onNavigateToProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
