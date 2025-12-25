
import React from 'react';
import { MOCK_CATEGORIES } from '../constants';

interface CategoryIconGridProps {
  onCategoryClick?: (category: string) => void;
}

const CategoryIconGrid: React.FC<CategoryIconGridProps> = ({ onCategoryClick }) => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Shop by Category</h2>
          <p className="text-gray-400 font-light">Browse our popular categories</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-10">
          {MOCK_CATEGORIES.map((cat) => (
            <button 
              key={cat.id}
              onClick={() => onCategoryClick?.(cat.name)}
              className="group flex flex-col items-center space-y-4 p-8 rounded-3xl bg-[#F5F5F7] hover:bg-black hover:text-white transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-black group-hover:bg-white/10 group-hover:text-white transition-colors duration-500 shadow-sm">
                {cat.icon}
              </div>
              <span className="text-sm font-bold uppercase tracking-widest leading-tight">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryIconGrid;
