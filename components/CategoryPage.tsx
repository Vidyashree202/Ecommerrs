
import React from 'react';
import { MOCK_CATEGORIES, MOCK_BRANDS } from '../constants';
import Breadcrumbs from './Breadcrumbs';
import { ArrowRight, Tag, Star } from 'lucide-react';

interface CategoryPageProps {
  onNavigateToShop: (category: string | null, brand: string | null) => void;
  onNavigate: (page: string) => void;
}

const CategoryPage: React.FC<CategoryPageProps> = ({ onNavigateToShop, onNavigate }) => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <Breadcrumbs items={['Home', 'Categories']} onNavigate={onNavigate} />

        {/* Header Section */}
        <div className="mb-16 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Explore the Catalog</h1>
          <p className="text-xl text-gray-500 font-light leading-relaxed">
            Discover our curated universe. Every object and label is selected for its 
            distinct balance of aesthetic purity and functional excellence.
          </p>
        </div>

        {/* Categories Section */}
        <div className="mb-24">
          <div className="flex items-center space-x-3 mb-10">
            <Tag className="w-5 h-5" />
            <h2 className="text-2xl font-bold uppercase tracking-widest">Browse by Category</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px] md:auto-rows-[250px]">
            {MOCK_CATEGORIES.map((cat) => (
              <button 
                key={cat.id}
                onClick={() => onNavigateToShop(cat.name, null)}
                className={`group relative overflow-hidden rounded-[32px] bg-gray-50 text-left transition-all duration-500 hover:shadow-2xl hover:shadow-gray-200 ${cat.gridSpan || ''}`}
              >
                <img 
                  src={cat.imageUrl} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="absolute bottom-8 left-8 right-8 flex flex-col justify-end h-full">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="inline-block py-1 px-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-white">
                      {cat.count} Objects
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    {cat.name}
                  </h3>
                  <p className="text-white/70 text-sm font-light leading-snug max-w-[80%] opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75">
                    {cat.description}
                  </p>
                  
                  <div className="mt-6 flex items-center space-x-2 text-white text-xs font-bold uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-150">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Brands Section */}
        <div className="mb-24">
          <div className="flex items-center space-x-3 mb-10">
            <Star className="w-5 h-5" />
            <h2 className="text-2xl font-bold uppercase tracking-widest">Browse by Brand</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {MOCK_BRANDS.map((brand) => (
              <button 
                key={brand.id}
                onClick={() => onNavigateToShop(null, brand.name)}
                className="group p-10 bg-gray-50 rounded-[32px] hover:bg-black transition-all duration-500 text-center flex flex-col items-center justify-center space-y-4 border border-transparent hover:shadow-2xl hover:shadow-black/10"
              >
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-sm">
                  <span className="text-xl font-black tracking-widest text-black uppercase">{brand.logo}</span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold uppercase tracking-widest transition-colors duration-500 group-hover:text-white">{brand.name}</h3>
                  <div className="flex items-center justify-center space-x-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 group-hover:text-white/60 transition-colors">
                    <span>Official Partner</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Materials / Tags Quick Links */}
        <div className="mt-32 border-t border-gray-100 pt-16">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-2">Most Popular Filters</h2>
              <p className="text-gray-400 font-light">Trending search terms this week.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {['Minimalism', 'Concrete', 'Aluminum', 'Glass', 'Wood', 'Textiles'].map((tag) => (
              <button 
                key={tag}
                onClick={() => onNavigateToShop(null, null)}
                className="px-6 py-10 rounded-3xl bg-[#F5F5F7] hover:bg-black hover:text-white transition-all duration-500 text-center flex flex-col items-center justify-center space-y-4 group"
              >
                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-white/20">
                  <span className="text-xs font-bold">{tag[0]}</span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest">{tag}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
