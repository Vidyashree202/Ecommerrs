
import React from 'react';
import { MOCK_BRANDS } from '../constants';

interface BrandSliderProps {
  onBrandClick?: (brand: string) => void;
}

const BrandSlider: React.FC<BrandSliderProps> = ({ onBrandClick }) => {
  return (
    <section className="py-24 bg-[#F5F5F7]">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <div className="mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Top Brands</h2>
          <p className="text-gray-400 font-light">Shop from your favorite brands</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24">
          {MOCK_BRANDS.map((brand) => (
            <div 
              key={brand.id}
              onClick={() => onBrandClick?.(brand.name)}
              className="grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer"
            >
              <span className="text-2xl md:text-4xl font-black tracking-widest text-black uppercase">
                {brand.logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSlider;
