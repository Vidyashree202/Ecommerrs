
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 z-10">
            <span className="inline-block py-1 px-3 bg-gray-100 rounded-full text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-6">
              New Collection 2024
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight mb-8">
              Purity in <br /> 
              <span className="text-gray-300 italic font-medium">Form & Function.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-500 max-w-lg mb-12 leading-relaxed font-light">
              Carefully curated tools and essentials for the modern lifestyle. 
              Designed with precision, crafted with care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group relative bg-black text-white px-8 py-5 rounded-full flex items-center justify-center space-x-3 overflow-hidden transition-all hover:pr-10">
                <span className="relative z-10 font-medium">Shop Collection</span>
                <ArrowRight className="w-4 h-4 stroke-[2] transition-transform group-hover:translate-x-1" />
              </button>
              <button className="px-8 py-5 rounded-full border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors">
                Explore Categories
              </button>
            </div>
          </div>

          {/* Visual Element */}
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gray-100 relative shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=1200" 
                alt="Minimalist design workspace" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            {/* Floating Info Tag */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl hidden sm:block border border-gray-50 max-w-[200px]">
              <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Featured Item</p>
              <p className="text-sm font-semibold">Aero Task Lamp</p>
              <p className="text-xs text-gray-500 mt-2">Precision engineered aluminum body with touch dimming control.</p>
            </div>
          </div>

        </div>
      </div>
      
      {/* Background Graphic Element */}
      <div className="absolute top-0 right-0 -z-10 opacity-[0.03] select-none pointer-events-none translate-x-1/4">
        <span className="text-[30vw] font-black leading-none uppercase">Lumina</span>
      </div>
    </section>
  );
};

export default Hero;
