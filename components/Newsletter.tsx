
import React from 'react';

const Newsletter: React.FC = () => {
  return (
    <section className="py-24 bg-black text-white">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-gray-400 font-light mb-12">Get updates on new arrivals and special offers</p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your Email Address"
              className="flex-grow bg-white/10 border border-white/20 rounded-full px-8 py-5 text-sm focus:outline-none focus:ring-1 focus:ring-white transition-all text-white placeholder-white/40"
            />
            <button className="bg-white text-black px-10 py-5 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-gray-100 transition-all">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
