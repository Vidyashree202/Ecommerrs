
import React from 'react';
import { MOCK_CATEGORIES } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Categories: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Discover Our Universe</h2>
            <p className="text-gray-500 font-light">Explore our curated collections across various lifestyle sectors, designed to bring harmony to your everyday routines.</p>
          </div>
          <a href="#" className="flex items-center space-x-2 text-sm font-bold uppercase tracking-widest text-black group">
            <span>View All</span>
            <div className="w-8 h-px bg-black group-hover:w-12 transition-all duration-300"></div>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-none md:grid-rows-2 gap-4 h-auto md:h-[600px]">
          {MOCK_CATEGORIES.map((cat) => (
            <div 
              key={cat.id}
              className={`group relative overflow-hidden rounded-3xl bg-gray-50 ${cat.gridSpan || ''}`}
            >
              <img 
                src={cat.imageUrl} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500"></div>
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div className="text-white">
                  <span className="inline-block py-1 px-2 bg-white/20 backdrop-blur-md rounded-md text-[10px] font-bold uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">
                    {cat.count} Items
                  </span>
                  <h3 className="text-2xl font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{cat.name}</h3>
                </div>
                <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
