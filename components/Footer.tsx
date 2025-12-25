
import React from 'react';
import { Instagram, Twitter, Youtube, Facebook, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent, page: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
      scrollToTop();
    }
  };

  return (
    <footer className="pt-24 pb-12 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-24">
          
          {/* Brand Info */}
          <div className="lg:col-span-4">
            <button 
              onClick={(e) => handleLinkClick(e as any, 'home')}
              className="text-2xl font-bold tracking-tighter uppercase mb-6 inline-block cursor-pointer hover:opacity-70 transition-opacity"
            >
              StepBrand India
            </button>
            <p className="text-sm text-gray-500 font-light leading-relaxed max-w-xs mb-8">
              StepBrand India is your one-stop destination for products that bring joy, comfort, and style to your lifestyle. We curate the best brands and vendors just for you.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-black transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors"><Youtube className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-black transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-8">Service</h4>
              <ul className="space-y-4">
                <li><button onClick={(e) => handleLinkClick(e, 'categories')} className="text-sm text-gray-500 hover:text-black transition-colors text-left">All Categories</button></li>
                <li><button onClick={(e) => handleLinkClick(e, 'shop')} className="text-sm text-gray-500 hover:text-black transition-colors text-left">All Products</button></li>
                <li><button onClick={(e) => handleLinkClick(e, 'categories')} className="text-sm text-gray-500 hover:text-black transition-colors text-left">Brands</button></li>
                <li><button onClick={(e) => handleLinkClick(e, 'home')} className="text-sm text-gray-500 hover:text-black transition-colors text-left">Vendors</button></li>
                <li><button onClick={(e) => handleLinkClick(e, 'blog')} className="text-sm text-gray-500 hover:text-black transition-colors text-left">Blog</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-8">Useful Links</h4>
              <ul className="space-y-4">
                <li><button onClick={(e) => handleLinkClick(e, 'home')} className="text-sm text-gray-500 hover:text-black transition-colors text-left">Home Page</button></li>
                <li><button onClick={(e) => handleLinkClick(e, 'about')} className="text-sm text-gray-500 hover:text-black transition-colors text-left">About Us</button></li>
                <li><button onClick={(e) => handleLinkClick(e, 'contact')} className="text-sm text-gray-500 hover:text-black transition-colors text-left">Contact Us</button></li>
                <li><button onClick={(e) => handleLinkClick(e, 'privacy')} className="text-sm text-gray-500 hover:text-black transition-colors text-left">Privacy Policy</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-8">Policy</h4>
              <ul className="space-y-4">
                <li><button onClick={(e) => handleLinkClick(e, 'refund')} className="text-sm text-gray-500 hover:text-black transition-colors text-left">Refund & Returns Policy</button></li>
                <li><button onClick={(e) => handleLinkClick(e, 'shipping')} className="text-sm text-gray-500 hover:text-black transition-colors text-left">Shipping Policy</button></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] text-gray-400 font-medium uppercase tracking-widest">
            © 2024 STEPBRAND INDIA. ALL RIGHTS RESERVED.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="w-10 h-10 border border-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:border-black hover:text-black transition-all"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
