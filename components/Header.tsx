
import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingCart, User, Menu, X, LogOut, ChevronDown } from 'lucide-react';
import { NAV_LINKS } from '../constants';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isLoggedIn: boolean;
  onLoginClick: () => void;
  onLogoutClick: () => void;
  onProfileClick: () => void;
  onSearchOpen: () => void;
  onWishlistOpen: () => void;
  onCartOpen: () => void;
  wishlistCount: number;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ 
  currentPage, 
  onNavigate, 
  isLoggedIn, 
  onLoginClick,
  onLogoutClick,
  onProfileClick,
  onSearchOpen,
  onWishlistOpen,
  onCartOpen,
  wishlistCount,
  cartCount
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-md border-b border-gray-100 py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <div className="flex-1 flex justify-start">
            <button 
              onClick={() => onNavigate('home')} 
              className="text-xl md:text-2xl font-bold tracking-tighter uppercase focus:outline-none"
            >
              StepBrand India
            </button>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-10 flex-none">
            {NAV_LINKS.map((link) => (
              <button 
                key={link.id} 
                onClick={() => onNavigate(link.id)}
                className={`text-sm font-medium transition-colors ${
                  currentPage === link.id ? 'text-black font-semibold underline underline-offset-8 decoration-2' : 'text-gray-600 hover:text-black'
                }`}
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex-1 flex justify-end items-center space-x-4 md:space-x-6">
            <button 
              onClick={onSearchOpen}
              className="hover:text-gray-500 transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>
            
            <button 
              onClick={onWishlistOpen}
              className="hidden sm:block hover:text-gray-500 transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 stroke-[1.5] ${wishlistCount > 0 ? 'fill-black stroke-black' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button 
              onClick={onCartOpen}
              className="relative group hover:text-gray-500 transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart className={`w-5 h-5 stroke-[1.5] ${cartCount > 0 ? 'fill-black stroke-black' : ''}`} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            
            {/* Auth Buttons */}
            <div className="flex items-center space-x-2 border-l border-gray-100 pl-4 md:pl-6 ml-2">
              {isLoggedIn ? (
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={onProfileClick}
                    className={`flex items-center space-x-2 group ${currentPage === 'profile' ? 'text-black' : 'text-gray-500 hover:text-black'}`}
                  >
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center transition-all group-hover:bg-black group-hover:text-white">
                      <User className="w-4 h-4" />
                    </div>
                    <span className="hidden lg:block text-xs font-bold uppercase tracking-widest">Account</span>
                  </button>
                  <button 
                    onClick={onLogoutClick}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    title="Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={onLoginClick}
                  className="bg-black text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-lg shadow-black/5 flex items-center space-x-2"
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sign In</span>
                </button>
              )}
            </div>
            
            {/* Mobile Menu Trigger */}
            <button 
              className="md:hidden ml-2"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Menu */}
      <div 
        className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div 
          className={`absolute top-0 right-0 h-full w-[80%] max-w-sm bg-white p-8 transition-transform duration-500 ease-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-12">
            <span className="text-xl font-bold tracking-tighter uppercase">StepBrand</span>
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <X className="w-6 h-6 stroke-[1.5]" />
            </button>
          </div>
          
          <nav className="flex flex-col space-y-8">
            {isLoggedIn && (
              <button 
                className="flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl text-left"
                onClick={() => {
                  onProfileClick();
                  setIsMobileMenuOpen(false);
                }}
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">Welcome back</p>
                  <p className="text-sm font-bold">My Profile</p>
                </div>
              </button>
            )}

            {NAV_LINKS.map((link) => (
              <button 
                key={link.id} 
                className={`text-2xl font-light text-left hover:translate-x-2 transition-transform duration-300 ${
                  currentPage === link.id ? 'font-medium text-black' : 'text-gray-500'
                }`}
                onClick={() => {
                  onNavigate(link.id);
                  setIsMobileMenuOpen(false);
                }}
              >
                {link.name}
              </button>
            ))}
            
            <div className="pt-8 border-t border-gray-100 flex flex-col space-y-6">
              <button 
                onClick={() => {
                  onSearchOpen();
                  setIsMobileMenuOpen(false);
                }}
                className="text-lg font-medium text-left text-gray-500 flex items-center space-x-4"
              >
                <Search className="w-5 h-5" />
                <span>Search Catalogue</span>
              </button>

              <button 
                onClick={() => {
                  onWishlistOpen();
                  setIsMobileMenuOpen(false);
                }}
                className="text-lg font-medium text-left text-gray-500 flex items-center space-x-4"
              >
                <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-black stroke-black' : ''}`} />
                <span>Wishlist ({wishlistCount})</span>
              </button>

              <button 
                onClick={() => {
                  onCartOpen();
                  setIsMobileMenuOpen(false);
                }}
                className="text-lg font-medium text-left text-gray-500 flex items-center space-x-4"
              >
                <ShoppingCart className={`w-5 h-5 ${cartCount > 0 ? 'fill-black stroke-black' : ''}`} />
                <span>Shopping Bag ({cartCount})</span>
              </button>
            </div>
            
            <div className="pt-8 mt-auto">
              {!isLoggedIn ? (
                <button 
                  onClick={() => {
                    onLoginClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full bg-black text-white py-4 rounded-2xl font-bold text-sm uppercase tracking-widest"
                >
                  Sign In
                </button>
              ) : (
                <button 
                  onClick={() => {
                    onLogoutClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full border border-red-100 text-red-500 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-red-50 transition-colors flex items-center justify-center space-x-3"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              )}
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;
