
import React from 'react';
import { MOCK_CATEGORIES, MOCK_BRANDS } from '../constants';
import { X } from 'lucide-react';

export interface FilterState {
  categories: string[];
  brands: string[];
  maxPrice: number;
}

interface FilterPanelProps {
  onClose?: () => void;
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ onClose, filters, onFilterChange }) => {
  const toggleCategory = (catName: string) => {
    const newCats = filters.categories.includes(catName)
      ? filters.categories.filter(c => c !== catName)
      : [...filters.categories, catName];
    onFilterChange({ ...filters, categories: newCats });
  };

  const toggleBrand = (brandName: string) => {
    const newBrands = filters.brands.includes(brandName)
      ? filters.brands.filter(b => b !== brandName)
      : [...filters.brands, brandName];
    onFilterChange({ ...filters, brands: newBrands });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, maxPrice: parseInt(e.target.value) });
  };

  const clearFilters = () => {
    onFilterChange({
      categories: [],
      brands: [],
      maxPrice: 5000
    });
  };

  return (
    <div className="flex flex-col space-y-10">
      <div className="flex justify-between items-center md:hidden mb-6">
        <h2 className="text-xl font-bold">Filters</h2>
        {onClose && (
          <button onClick={onClose}>
            <X className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest mb-6">Categories</h3>
        <ul className="space-y-3">
          {MOCK_CATEGORIES.map((cat) => (
            <li key={cat.id}>
              <label className="flex items-center space-x-3 cursor-pointer group">
                <div 
                  onClick={() => toggleCategory(cat.name)}
                  className={`w-4 h-4 border rounded flex items-center justify-center transition-all ${
                    filters.categories.includes(cat.name) ? 'bg-black border-black' : 'border-gray-300 group-hover:border-black'
                  }`}
                >
                  {filters.categories.includes(cat.name) && (
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  )}
                </div>
                <span className={`text-sm transition-colors font-light ${
                  filters.categories.includes(cat.name) ? 'text-black font-medium' : 'text-gray-500 group-hover:text-black'
                }`}>
                  {cat.name}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest mb-6">Max Price: ₹{filters.maxPrice}</h3>
        <div className="space-y-4">
          <input 
            type="range" 
            className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
            min="0"
            max="5000"
            step="100"
            value={filters.maxPrice}
            onChange={handlePriceChange}
          />
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-gray-400">₹0</span>
            <span className="text-xs font-medium text-gray-400">₹5000+</span>
          </div>
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest mb-6">Brands</h3>
        <ul className="space-y-3">
          {MOCK_BRANDS.map((brand) => (
            <li key={brand.id}>
              <label className="flex items-center space-x-3 cursor-pointer group">
                <div 
                  onClick={() => toggleBrand(brand.name)}
                  className={`w-4 h-4 border rounded flex items-center justify-center transition-all ${
                    filters.brands.includes(brand.name) ? 'bg-black border-black' : 'border-gray-300 group-hover:border-black'
                  }`}
                >
                  {filters.brands.includes(brand.name) && (
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  )}
                </div>
                <span className={`text-sm transition-colors font-light ${
                  filters.brands.includes(brand.name) ? 'text-black font-medium' : 'text-gray-500 group-hover:text-black'
                }`}>
                  {brand.name}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      <button 
        onClick={clearFilters}
        className="w-full py-4 border border-black text-[11px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all rounded-xl"
      >
        Clear All Filters
      </button>
    </div>
  );
};

export default FilterPanel;
