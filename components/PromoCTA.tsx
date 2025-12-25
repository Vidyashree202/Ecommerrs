
import React from 'react';

const PromoCTA: React.FC = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="bg-black rounded-[40px] p-12 lg:p-24 text-center text-white relative overflow-hidden">
          {/* Subtle circle background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-white/5 rounded-full scale-[1.5]"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-60 mb-8 inline-block">Exclusive Membership</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-tight">
              elevate your <br /> lifestyle today.
            </h2>
            <p className="text-lg text-gray-400 font-light mb-12">
              Join the Lumina Collective and get early access to limited collections, exclusive content, and 10% off your first order.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="bg-white text-black px-10 py-5 rounded-full font-bold text-sm hover:bg-gray-100 transition-colors w-full sm:w-auto uppercase tracking-wider">
                Join Collective
              </button>
              <button className="bg-transparent border border-white/20 px-10 py-5 rounded-full font-bold text-sm hover:bg-white/5 transition-colors w-full sm:w-auto uppercase tracking-wider">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoCTA;
