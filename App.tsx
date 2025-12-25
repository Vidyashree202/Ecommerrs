
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import CategoryIconGrid from './components/CategoryIconGrid';
import ProductCard from './components/ProductCard';
import Benefits from './components/Benefits';
import BrandSlider from './components/BrandSlider';
import VendorCard from './components/VendorCard';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ShopPage from './components/ShopPage';
import CategoryPage from './components/CategoryPage';
import ProductDetailsPage from './components/ProductDetailsPage';
import ContactUsPage from './components/ContactUsPage';
import ProfilePage from './components/ProfilePage';
import SearchModal from './components/SearchModal';
import WishlistDrawer from './components/WishlistDrawer';
import CartDrawer from './components/CartDrawer';
import LoginPage from './components/LoginPage';
import StaticContentPage from './components/StaticContentPage';
import OrderSuccessModal from './components/OrderSuccessModal';
import { MOCK_PRODUCTS, MOCK_VENDORS } from './constants';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string | null>(null);
  const [activeBrandFilter, setActiveBrandFilter] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<{id: string, quantity: number}[]>([]);

  // Smooth scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, selectedProductId]);

  const navigateToShop = (category: string | null = null, brand: string | null = null) => {
    setActiveCategoryFilter(category);
    setActiveBrandFilter(brand);
    setCurrentPage('shop');
  };

  const navigateToProduct = (id: string) => {
    setSelectedProductId(id);
    setCurrentPage('details');
  };

  const handleAddToCart = (productId: string, quantity: number = 1) => {
    if (!isLoggedIn) {
      setCurrentPage('login');
      return false;
    }
    
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing) {
        return prev.map(item => item.id === productId ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { id: productId, quantity }];
    });

    setIsCartOpen(true);
    return true;
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCart([]); // Clear cart
    setIsOrderSuccessOpen(true);
  };

  const toggleWishlist = (productId: string) => {
    if (!isLoggedIn) {
      setCurrentPage('login');
      return;
    }
    setWishlist(prev => {
      const isWishlisted = prev.includes(productId);
      if (isWishlisted) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('home');
  };

  const renderHomeContent = () => (
    <>
      <HeroSlider 
        onShopClick={() => navigateToShop()} 
        onViewCollectionClick={() => setCurrentPage('categories')}
      />
      <CategoryIconGrid onCategoryClick={(cat) => navigateToShop(cat)} />

      {/* WHAT’S NEW / NEW ARRIVALS */}
      <section className="py-24 bg-[#FCFCFC]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex items-end justify-between mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">What’s New Arrivals</h2>
              <p className="text-gray-400 font-light">Discover our latest collection of amazing products</p>
            </div>
            <button 
              onClick={() => navigateToShop()}
              className="hidden sm:block text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-gray-400 hover:border-gray-400 transition-colors"
            >
              View All New Arrivals
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MOCK_PRODUCTS.filter(p => p.isNew).map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onNavigate={navigateToProduct} 
                onAddToCart={() => handleAddToCart(product.id)}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={() => toggleWishlist(product.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Featured Products</h2>
            <p className="text-gray-400 font-light">Hand-picked products just for you</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MOCK_PRODUCTS.slice(4, 8).map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onNavigate={navigateToProduct} 
                onAddToCart={() => handleAddToCart(product.id)}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={() => toggleWishlist(product.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BEST SELLING PRODUCTS */}
      <section className="py-24 bg-[#FCFCFC]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex items-end justify-between mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Best Selling Products</h2>
              <p className="text-gray-400 font-light">Our most popular products based on sales</p>
            </div>
            <button 
              onClick={() => navigateToShop()}
              className="hidden sm:block text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-gray-400 hover:border-gray-400 transition-colors"
            >
              View All Best Sellers
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MOCK_PRODUCTS.slice(0, 4).map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onNavigate={navigateToProduct} 
                onAddToCart={() => handleAddToCart(product.id)}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={() => toggleWishlist(product.id)}
              />
            ))}
          </div>
        </div>
      </section>

      <BrandSlider onBrandClick={(brand) => navigateToShop(null, brand)} />

      {/* TOP RATED PRODUCTS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Top Rated Products</h2>
            <p className="text-gray-400 font-light">Highest rated products by our customers</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MOCK_PRODUCTS.filter(p => p.rating >= 4.8).map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onNavigate={navigateToProduct} 
                onAddToCart={() => handleAddToCart(product.id)}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={() => toggleWishlist(product.id)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#F5F5F7]">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-2">Top Sellers / Vendors</h2>
            <p className="text-gray-400 font-light">Shop from our trusted vendors</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_VENDORS.map(vendor => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        </div>
      </section>

      <Benefits />
      <Newsletter />
    </>
  );

  const renderContent = () => {
    if (currentPage === 'login') {
      return (
        <LoginPage 
          onLoginSuccess={() => setIsLoggedIn(true)} 
          onNavigateHome={() => setCurrentPage('home')} 
        />
      );
    }

    if (currentPage === 'profile') {
      return (
        <ProfilePage onLogout={handleLogout} />
      );
    }

    if (currentPage === 'details' && selectedProductId) {
      const product = MOCK_PRODUCTS.find(p => p.id === selectedProductId);
      if (product) {
        return (
          <ProductDetailsPage 
            product={product} 
            onNavigateToProduct={navigateToProduct} 
            onNavigate={setCurrentPage}
            onNavigateToShop={navigateToShop}
            onAddToCart={(qty) => handleAddToCart(product.id, qty)}
            isWishlisted={wishlist.includes(product.id)}
            onToggleWishlist={() => toggleWishlist(product.id)}
            cartCount={cart.find(item => item.id === product.id)?.quantity || 0}
          />
        );
      }
    }

    // Informational and Policy Pages
    if (['about', 'blog', 'privacy', 'refund', 'shipping'].includes(currentPage)) {
      return <StaticContentPage type={currentPage as any} onNavigate={setCurrentPage} />;
    }

    switch (currentPage) {
      case 'shop':
        return (
          <ShopPage 
            onNavigateToProduct={navigateToProduct} 
            onAddToCart={(id) => handleAddToCart(id)} 
            onNavigate={setCurrentPage}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            initialCategory={activeCategoryFilter}
            initialBrand={activeBrandFilter}
          />
        );
      case 'categories':
        return (
          <CategoryPage 
            onNavigateToShop={(cat, brand) => navigateToShop(cat, brand)} 
            onNavigate={setCurrentPage}
          />
        );
      case 'contact':
        return <ContactUsPage onNavigate={setCurrentPage} />;
      case 'home':
      default:
        return renderHomeContent();
    }
  };

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen selection:bg-black selection:text-white bg-[#FCFCFC] text-[#1A1A1A]">
      <Header 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        isLoggedIn={isLoggedIn}
        onLoginClick={() => setCurrentPage('login')}
        onLogoutClick={handleLogout}
        onProfileClick={() => setCurrentPage('profile')}
        onSearchOpen={() => setIsSearchOpen(true)}
        onWishlistOpen={() => {
          if (!isLoggedIn) {
            setCurrentPage('login');
          } else {
            setIsWishlistOpen(true);
          }
        }}
        onCartOpen={() => {
          if (!isLoggedIn) {
            setCurrentPage('login');
          } else {
            setIsCartOpen(true);
          }
        }}
        wishlistCount={wishlist.length}
        cartCount={totalCartItems}
      />
      <main>
        {renderContent()}
      </main>
      <Footer onNavigate={setCurrentPage} />

      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
        onNavigateToProduct={navigateToProduct}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlist}
        onRemove={toggleWishlist}
        onNavigateToProduct={navigateToProduct}
        onAddToCart={(name) => {
          const product = MOCK_PRODUCTS.find(p => p.name === name);
          if (product) handleAddToCart(product.id);
        }}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onNavigateToProduct={navigateToProduct}
        onCheckout={handleCheckout}
      />

      <OrderSuccessModal 
        isOpen={isOrderSuccessOpen} 
        onClose={() => {
          setIsOrderSuccessOpen(false);
          setCurrentPage('home');
        }} 
        onContinueShopping={() => {
          setIsOrderSuccessOpen(false);
          setCurrentPage('shop');
        }}
      />
    </div>
  );
}

export default App;
