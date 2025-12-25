
import React from 'react';
import Breadcrumbs from './Breadcrumbs';

type PageType = 'about' | 'blog' | 'privacy' | 'refund' | 'shipping';

interface StaticContentPageProps {
  type: PageType;
  onNavigate: (page: string) => void;
}

const StaticContentPage: React.FC<StaticContentPageProps> = ({ type, onNavigate }) => {
  const contentMap: Record<PageType, { title: string; subtitle: string; body: React.ReactNode }> = {
    about: {
      title: 'Our Journey.',
      subtitle: 'Designing a legacy of excellence and modern comfort.',
      body: (
        <div className="space-y-10">
          <p className="text-xl text-gray-500 font-light leading-relaxed">
            Founded in 2024, StepBrand India was born from a simple observation: modern objects should be as beautiful as they are functional. We believe in the Swiss principle of design purity, where every line serves a purpose.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest">Our Vision</h3>
              <p className="text-gray-500 font-light leading-relaxed">To become the global destination for curated essentials that transform everyday routines into moments of joy.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest">Our Promise</h3>
              <p className="text-gray-500 font-light leading-relaxed">Uncompromising quality, ethically sourced materials, and a customer experience that prioritizes your peace of mind.</p>
            </div>
          </div>
        </div>
      )
    },
    blog: {
      title: 'The Journal.',
      subtitle: 'Reflections on design, lifestyle, and curated objects.',
      body: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[16/9] bg-gray-50 rounded-[32px] overflow-hidden mb-6">
                <img 
                  src={`https://images.unsplash.com/photo-${1500000000000 + (i * 100000)}?auto=format&fit=crop&q=80&w=800`} 
                  alt="Blog post" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Design Trends • Oct {20 - i}, 2024</span>
              <h3 className="text-2xl font-bold mt-2 group-hover:underline">The Evolution of Minimalist Workspaces</h3>
            </div>
          ))}
        </div>
      )
    },
    privacy: {
      title: 'Privacy Policy.',
      subtitle: 'How we protect and respect your personal data.',
      body: (
        <div className="prose prose-sm max-w-none text-gray-500 font-light space-y-8">
          <section>
            <h3 className="text-black font-bold uppercase tracking-widest text-xs mb-4">1. Information Collection</h3>
            <p>We collect information you provide directly to us, such as when you create an account, make a purchase, or contact support. This includes name, email, and shipping address.</p>
          </section>
          <section>
            <h3 className="text-black font-bold uppercase tracking-widest text-xs mb-4">2. Use of Data</h3>
            <p>Your data is used solely to process orders, improve our services, and communicate updates about your purchases. We never sell your data to third parties.</p>
          </section>
        </div>
      )
    },
    refund: {
      title: 'Returns & Refunds.',
      subtitle: 'Hassle-free resolutions for your purchases.',
      body: (
        <div className="space-y-8">
          <div className="p-8 bg-gray-50 rounded-[32px] border border-gray-100">
            <h3 className="text-lg font-bold mb-4">30-Day Money Back Guarantee</h3>
            <p className="text-gray-500 font-light leading-relaxed">If you're not completely satisfied with your purchase, return it in its original condition within 30 days for a full refund or exchange.</p>
          </div>
          <ul className="space-y-4">
            <li className="flex items-start space-x-4">
              <div className="w-1.5 h-1.5 bg-black rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-gray-500">Items must be unused and in original packaging.</p>
            </li>
            <li className="flex items-start space-x-4">
              <div className="w-1.5 h-1.5 bg-black rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-gray-500">Refunds are processed to the original payment method within 7 business days.</p>
            </li>
          </ul>
        </div>
      )
    },
    shipping: {
      title: 'Shipping Policy.',
      subtitle: 'Global logistics with a personal touch.',
      body: (
        <div className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <h4 className="font-bold text-sm">Domestic</h4>
              <p className="text-xs text-gray-400">3-5 Business Days</p>
              <p className="text-sm text-gray-500">Free on all orders.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-sm">Express</h4>
              <p className="text-xs text-gray-400">1-2 Business Days</p>
              <p className="text-sm text-gray-500">₹250 Flat Rate.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-sm">International</h4>
              <p className="text-xs text-gray-400">7-14 Business Days</p>
              <p className="text-sm text-gray-500">Varies by region.</p>
            </div>
          </div>
        </div>
      )
    }
  };

  const page = contentMap[type];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <Breadcrumbs items={['Home', type.charAt(0).toUpperCase() + type.slice(1)]} onNavigate={onNavigate} />
        
        <div className="max-w-4xl mt-12">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {page.title}
          </h1>
          <p className="text-xl text-gray-400 font-light mb-16 animate-in fade-in slide-in-from-bottom-4 delay-100 duration-500">
            {page.subtitle}
          </p>
          
          <div className="animate-in fade-in slide-in-from-bottom-8 delay-200 duration-700">
            {page.body}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaticContentPage;
