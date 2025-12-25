
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { X, Search, ArrowRight, Tag, Package, History } from 'lucide-react';
import { Product } from '../types';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from '../constants';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToProduct: (id: string) => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigateToProduct }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      setQuery('');
    }
  }, [isOpen]);

  // Enhanced search logic with scoring (Fuzzy-like)
  const searchState = useMemo(() => {
    const trimmedQuery = query.trim().toLowerCase();
    if (trimmedQuery.length < 1) return { products: [], categories: [], terms: [] };

    // 1. Calculate matching categories
    const matchingCategories = MOCK_CATEGORIES.filter(cat => 
      cat.name.toLowerCase().includes(trimmedQuery)
    ).slice(0, 3);

    // 2. Calculate matching products with simple scoring
    const scoredProducts = MOCK_PRODUCTS.map(product => {
      let score = 0;
      const name = product.name.toLowerCase();
      const brand = product.brand.toLowerCase();
      const cat = product.category.toLowerCase();

      // Exact match
      if (name === trimmedQuery) score += 100;
      // Starts with
      else if (name.startsWith(trimmedQuery)) score += 50;
      // Includes exact phrase
      else if (name.includes(trimmedQuery)) score += 30;
      
      // Keywords check (split by space)
      const keywords = trimmedQuery.split(' ');
      let keywordMatches = 0;
      keywords.forEach(kw => {
        if (kw && (name.includes(kw) || brand.includes(kw) || cat.includes(kw))) {
          keywordMatches++;
        }
      });
      score += (keywordMatches * 10);

      return { product, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score);

    // 3. Extract suggested terms (Product names & brands)
    const suggestedTerms = Array.from(new Set([
      ...scoredProducts.slice(0, 5).map(i => i.product.name),
      ...scoredProducts.slice(0, 3).map(i => i.product.brand)
    ])).slice(0, 5);

    return {
      products: scoredProducts.map(i => i.product),
      categories: matchingCategories,
      terms: suggestedTerms
    };
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="container mx-auto px-6 md:px-12 h-full flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center py-8">
          <span className="text-xl font-bold tracking-tighter uppercase">StepBrand India</span>
          <button 
            onClick={onClose}
            className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
          >
            <X className="w-6 h-6 stroke-[1.5]" />
          </button>
        </div>

        {/* Search Input Area */}
        <div className="mt-12 md:mt-24 mb-12">
          <div className="relative max-w-4xl mx-auto">
            <Search className={`absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 transition-colors stroke-[1.5] ${query ? 'text-black' : 'text-gray-300'}`} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, brands, categories..."
              className="w-full bg-transparent border-b-2 border-gray-100 py-6 pl-14 pr-4 text-3xl md:text-5xl font-light focus:outline-none focus:border-black transition-colors placeholder:text-gray-200"
            />
          </div>
        </div>

        {/* Results & Suggestions Area */}
        <div className="flex-grow overflow-y-auto no-scrollbar pb-24">
          <div className="max-w-4xl mx-auto">
            {query.trim().length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 animate-in slide-in-from-bottom-4 duration-500">
                
                {/* Left Side: Auto-Suggestions */}
                <div className="lg:col-span-4 space-y-10">
                  {/* Category Suggestions */}
                  {searchState.categories.length > 0 && (
                    <div>
                      <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 flex items-center">
                        <Tag className="w-3 h-3 mr-2" /> Categories
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {searchState.categories.map(cat => (
                          <button 
                            key={cat.id}
                            onClick={() => setQuery(cat.name)}
                            className="px-4 py-2 rounded-full bg-gray-100 text-xs font-medium hover:bg-black hover:text-white transition-all"
                          >
                            {cat.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Term Suggestions */}
                  {searchState.terms.length > 0 && (
                    <div>
                      <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 flex items-center">
                        <History className="w-3 h-3 mr-2" /> Suggestions
                      </h5>
                      <ul className="space-y-4">
                        {searchState.terms.map(term => (
                          <li key={term}>
                            <button 
                              onClick={() => setQuery(term)}
                              className="text-sm font-light text-gray-600 hover:text-black hover:translate-x-1 transition-all flex items-center group"
                            >
                              <Search className="w-3 h-3 mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                              {term}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Right Side: Product Results */}
                <div className="lg:col-span-8">
                  <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 flex items-center">
                    <Package className="w-3 h-3 mr-2" /> Products ({searchState.products.length})
                  </h5>
                  
                  {searchState.products.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                      {searchState.products.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => {
                            onNavigateToProduct(product.id);
                            onClose();
                          }}
                          className="flex items-center p-4 rounded-3xl hover:bg-gray-50 transition-all group text-left border border-transparent hover:border-gray-100"
                        >
                          <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          </div>
                          <div className="ml-6 flex-grow">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{product.category} • {product.brand}</p>
                            <h4 className="text-base font-bold group-hover:text-black transition-colors">{product.name}</h4>
                            <p className="text-sm font-medium">₹{product.price}</p>
                          </div>
                          <ArrowRight className="w-5 h-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 border-2 border-dashed border-gray-100 rounded-[32px] flex flex-col items-center justify-center text-center">
                      <p className="text-lg text-gray-300 font-light italic">No products found matching your search</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Default View (Empty Query) */
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 animate-in fade-in duration-700">
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">Popular Searches</h5>
                  <ul className="space-y-4">
                    {['Bed Sheets', 'Draaevion', 'Lakme', 'Coconut Oil'].map(term => (
                      <li key={term}>
                        <button 
                          onClick={() => setQuery(term)}
                          className="text-lg font-light hover:text-black hover:translate-x-2 transition-all flex items-center group"
                        >
                          <ArrowRight className="w-4 h-4 mr-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                          {term}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">Trending Brands</h5>
                  <ul className="space-y-4">
                    {['ARH Trends', 'Lakme', 'Parachute'].map(brand => (
                      <li key={brand}>
                        <button 
                          onClick={() => setQuery(brand)}
                          className="text-lg font-light hover:text-black hover:translate-x-2 transition-all flex items-center group"
                        >
                          <ArrowRight className="w-4 h-4 mr-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                          {brand}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-gray-50 p-8 rounded-[32px]">
                  <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-4">Quick Tip</h5>
                  <p className="text-sm font-light text-gray-500 leading-relaxed">
                    Try searching by brand name or category to find exactly what you're looking for faster.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
