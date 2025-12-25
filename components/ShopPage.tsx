
import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import FilterPanel, { FilterState } from './FilterPanel';
import Breadcrumbs from './Breadcrumbs';
import { Filter, ChevronDown, LayoutGrid, List } from 'lucide-react';

interface ShopPageProps {
  onNavigateToProduct: (id: string) => void;
  onAddToCart: (productId: string) => void;
  onNavigate: (page: string) => void;
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  initialCategory?: string | null;
  initialBrand?: string | null;
}

const ShopPage: React.FC<ShopPageProps> = ({ 
  onNavigateToProduct, 
  onAddToCart,
  onNavigate,
  wishlist,
  onToggleWishlist,
  initialCategory,
  initialBrand
}) => {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'relevance' | 'priceLow' | 'priceHigh' | 'rating'>('relevance');

  const [filters, setFilters] = useState<FilterState>({
    categories: initialCategory ? [initialCategory] : [],
    brands: initialBrand ? [initialBrand] : [],
    maxPrice: 5000
  });

  // Sync initial filters if they change from parent
  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      categories: initialCategory ? [initialCategory] : prev.categories,
      brands: initialBrand ? [initialBrand] : prev.brands
    }));
  }, [initialCategory, initialBrand]);

  const filteredProducts = useMemo(() => {
    let result = MOCK_PRODUCTS.filter(product => {
      const categoryMatch = filters.categories.length === 0 || filters.categories.includes(product.category);
      const brandMatch = filters.brands.length === 0 || filters.brands.includes(product.brand);
      const priceMatch = product.price <= filters.maxPrice;
      return categoryMatch && brandMatch && priceMatch;
    });

    // Sort result
    switch (sortBy) {
      case 'priceLow':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'priceHigh':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Relevance - default order
        break;
    }

    return result;
  }, [filters, sortBy]);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <Breadcrumbs items={['Home', 'Shop', 'All Essentials']} onNavigate={onNavigate} />

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:w-1/4">
            <div className="sticky top-32">
              <FilterPanel filters={filters} onFilterChange={setFilters} />
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-6 border-b border-gray-100 pb-8">
              <div>
                <h1 className="text-3xl font-bold tracking-tight mb-1">Catalog</h1>
                <p className="text-sm text-gray-400 font-light">Showing {filteredProducts.length} curated objects</p>
              </div>

              <div className="flex items-center space-x-6">
                {/* View Switch */}
                <div className="hidden sm:flex items-center bg-gray-50 p-1 rounded-lg">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-black' : 'text-gray-400'}`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-black' : 'text-gray-400'}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                {/* Sort */}
                <div className="relative group">
                  <button className="flex items-center space-x-2 text-sm font-semibold border-b border-black py-1">
                    <span>Sort by: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1)}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white shadow-2xl rounded-xl p-4 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all z-20 border border-gray-100">
                    <ul className="space-y-3 text-sm font-medium">
                      <li onClick={() => setSortBy('priceLow')} className="hover:text-black cursor-pointer text-gray-500">Price: Low to High</li>
                      <li onClick={() => setSortBy('priceHigh')} className="hover:text-black cursor-pointer text-gray-500">Price: High to Low</li>
                      <li onClick={() => setSortBy('relevance')} className="hover:text-black cursor-pointer text-gray-500">Relevance</li>
                      <li onClick={() => setSortBy('rating')} className="hover:text-black cursor-pointer text-gray-500">Best Rating</li>
                    </ul>
                  </div>
                </div>

                <button 
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden flex items-center space-x-2 bg-black text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  <Filter className="w-4 h-4" />
                  <span>Filters</span>
                </button>
              </div>
            </div>

            {/* Grid */}
            {filteredProducts.length > 0 ? (
              <>
                <div className={`grid gap-x-8 gap-y-12 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                  {filteredProducts.map((product) => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onNavigate={onNavigateToProduct}
                      onAddToCart={() => onAddToCart(product.id)}
                      isWishlisted={wishlist.includes(product.id)}
                      onToggleWishlist={() => onToggleWishlist(product.id)}
                    />
                  ))}
                </div>

                {/* Pagination */}
                <div className="mt-24 flex justify-center items-center space-x-4">
                  <button className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-gray-300 hover:border-black hover:text-black transition-all">
                    1
                  </button>
                  <button className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-bold">
                    2
                  </button>
                  <button className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-gray-300 hover:border-black hover:text-black transition-all">
                    3
                  </button>
                </div>
              </>
            ) : (
              <div className="py-32 text-center bg-gray-50 rounded-[40px]">
                <h3 className="text-2xl font-bold mb-4">No objects found.</h3>
                <p className="text-gray-400 mb-8 font-light">Try adjusting your filters to find what you're looking for.</p>
                <button 
                  onClick={() => setFilters({ categories: [], brands: [], maxPrice: 5000 })}
                  className="bg-black text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div 
        className={`fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isMobileFilterOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileFilterOpen(false)}
      >
        <div 
          className={`absolute bottom-0 left-0 right-0 max-h-[90vh] bg-white rounded-t-[40px] p-8 overflow-y-auto transition-transform duration-500 ease-out ${
            isMobileFilterOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <FilterPanel 
            filters={filters} 
            onFilterChange={setFilters} 
            onClose={() => setIsMobileFilterOpen(false)} 
          />
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
