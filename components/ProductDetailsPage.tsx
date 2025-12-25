
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import Breadcrumbs from './Breadcrumbs';
import ProductCard from './ProductCard';
import { MOCK_PRODUCTS } from '../constants';
import { Heart, Star, Minus, Plus, ShoppingCart, ShieldCheck, RefreshCcw, Truck, ThumbsUp, MessageSquare, Camera, ArrowLeft, ShoppingBag } from 'lucide-react';

interface ProductDetailsPageProps {
  product: Product;
  onNavigateToProduct: (id: string) => void;
  onNavigate: (page: string) => void;
  onNavigateToShop: (category: string | null, brand: string | null) => void;
  onAddToCart?: (quantity: number) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (id: string) => void;
  cartCount?: number;
}

const MOCK_REVIEWS_LIST = [
  {
    id: 1,
    author: "Elena Rodriguez",
    rating: 5,
    date: "Oct 24, 2024",
    title: "Unmatched Quality",
    comment: "The tactile feel of this object is incredible. You can really tell the attention to detail in the finishing. It fits perfectly into my minimalist workspace.",
    likes: 12
  },
  {
    id: 2,
    author: "Marcus Chen",
    rating: 4,
    date: "Oct 12, 2024",
    title: "Beautiful Form",
    comment: "Stunning aesthetic. It's as much a piece of art as it is a functional tool. My only minor gripe was the packaging took a moment to open safely.",
    likes: 5
  },
  {
    id: 3,
    author: "Sarah Jenkins",
    rating: 5,
    date: "Sep 28, 2024",
    title: "Worth every rupee",
    comment: "I was hesitant at first due to the price point, but after using it for a week, I'm a convert. The durability is evident.",
    likes: 8
  }
];

const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({ 
  product, 
  onNavigateToProduct, 
  onNavigate,
  onNavigateToShop,
  onAddToCart,
  isWishlisted = false,
  onToggleWishlist,
  cartCount = 0
}) => {
  const [activeImage, setActiveImage] = useState(product.gallery?.[0] || product.imageUrl);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedColor, setSelectedColor] = useState(product.variants?.colors?.[0] || null);

  // Reset gallery and quantity when product changes
  useEffect(() => {
    setActiveImage(product.gallery?.[0] || product.imageUrl);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const relatedProducts = MOCK_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleBackToShop = () => {
    onNavigate('shop');
  };

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
          <Breadcrumbs items={['Home', 'Shop', product.category, product.name]} onNavigate={onNavigate} />
          <button 
            onClick={handleBackToShop}
            className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors mb-8 md:mb-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Shop</span>
          </button>
        </div>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-32">
          
          {/* Gallery Section */}
          <div className="flex flex-col-reverse md:flex-row gap-6">
            {/* Thumbnails */}
            {product.gallery && product.gallery.length > 1 && (
              <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible no-scrollbar pb-2 md:pb-0">
                {product.gallery.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`relative w-20 h-24 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 duration-300 ${
                      activeImage === img ? 'border-black scale-105' : 'border-transparent opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} thumb ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            
            {/* Main Image */}
            <div className="flex-grow aspect-[4/5] rounded-[40px] overflow-hidden bg-[#F5F5F7] relative group">
              <img 
                src={activeImage} 
                alt={product.name} 
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors pointer-events-none"></div>
            </div>
          </div>

          {/* Info Section */}
          <div className="flex flex-col">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400">{product.brand}</p>
                <div className="flex items-center space-x-1">
                  <Star className="w-3.5 h-3.5 fill-yellow-400 stroke-none" />
                  <span className="text-sm font-bold">{product.rating}</span>
                  <span className="text-xs text-gray-400 font-light ml-1">(124 Reviews)</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">{product.name}</h1>
              <div className="flex items-baseline space-x-4">
                <p className="text-3xl font-light text-gray-900">₹{product.price}</p>
                {product.originalPrice && (
                  <p className="text-lg text-gray-400 line-through font-light">₹{product.originalPrice}</p>
                )}
              </div>
            </div>

            <p className="text-gray-500 font-light leading-relaxed mb-10 text-lg lg:text-xl">
              {product.description}
            </p>

            {/* Bag Status Badge */}
            {cartCount > 0 && (
              <div className="mb-6 flex items-center space-x-2 bg-black/5 w-fit px-4 py-2 rounded-full border border-black/10 animate-in fade-in slide-in-from-left-4 duration-500">
                <ShoppingBag className="w-4 h-4 text-black" />
                <span className="text-xs font-bold uppercase tracking-widest text-black">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'} currently in your bag
                </span>
              </div>
            )}

            {/* Variants */}
            {product.variants?.colors && (
              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-widest mb-4">Select Color</p>
                <div className="flex space-x-3">
                  {product.variants.colors.map(color => (
                    <button 
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition-all p-1 ${
                        selectedColor === color ? 'border-black' : 'border-transparent hover:border-gray-200'
                      }`}
                    >
                      <div className="w-full h-full rounded-full" style={{ backgroundColor: color }}></div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & CTA */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex items-center justify-between bg-gray-50 rounded-full px-6 py-4 border border-gray-100 w-full sm:w-auto sm:min-w-[140px]">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))} 
                  className="hover:text-black text-gray-400 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-sm w-8 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)} 
                  className="hover:text-black text-gray-400 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              
              <button 
                onClick={() => quantity > 0 && onAddToCart?.(quantity)}
                disabled={quantity === 0}
                className={`flex-grow bg-black text-white px-8 py-4 rounded-full font-bold flex items-center justify-center space-x-3 transition-all shadow-xl uppercase tracking-widest text-xs h-[58px] ${
                  quantity === 0 ? 'opacity-50 cursor-not-allowed grayscale' : 'hover:bg-gray-800 shadow-black/10'
                }`}
              >
                <ShoppingCart className="w-4 h-4" />
                <span>{cartCount > 0 ? 'Add More to Bag' : 'Add to Bag'}</span>
              </button>
              
              <button 
                onClick={() => onToggleWishlist?.(product.id)}
                className={`w-[58px] h-[58px] rounded-full border border-gray-200 flex items-center justify-center transition-all flex-shrink-0 ${
                  isWishlisted ? 'bg-red-50 border-red-100' : 'hover:bg-gray-50'
                }`}
              >
                <Heart className={`w-5 h-5 transition-colors ${isWishlisted ? 'fill-red-500 stroke-red-500' : 'stroke-[1.5]'}`} />
              </button>
            </div>

            {/* Trust Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-gray-100">
              <div className="flex items-center space-x-3 group">
                <Truck className="w-5 h-5 text-gray-400 stroke-[1.5] group-hover:text-black transition-colors" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 leading-tight">Fast Free Delivery</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <RefreshCcw className="w-5 h-5 text-gray-400 stroke-[1.5] group-hover:text-black transition-colors" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 leading-tight">30 Day Returns</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <ShieldCheck className="w-5 h-5 text-gray-400 stroke-[1.5] group-hover:text-black transition-colors" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 leading-tight">Secured Payment</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mb-32">
          <div className="flex space-x-12 border-b border-gray-100 mb-12 overflow-x-auto no-scrollbar">
            {['Description', 'Specifications', 'Reviews'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`pb-6 text-xs font-bold uppercase tracking-widest relative transition-colors flex-shrink-0 ${
                  activeTab === tab.toLowerCase() ? 'text-black' : 'text-gray-400 hover:text-black'
                }`}
              >
                {tab}
                {activeTab === tab.toLowerCase() && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-black rounded-t-full"></div>
                )}
              </button>
            ))}
          </div>

          <div className="max-w-4xl">
            {activeTab === 'description' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <p className="text-xl text-gray-500 font-light leading-relaxed">
                  {product.description} StepBrand India objects are designed to be heirloom-quality additions to your lifestyle. 
                  Every material is sourced responsibly, and every finish is applied by hand 
                  to ensure a unique, tactile quality. 
                </p>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-gray-50 p-8 rounded-3xl">
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-4">Sustainability</h4>
                    <p className="text-gray-500 text-sm font-light leading-relaxed">We use 100% recycled packaging and ethically sourced materials for every order.</p>
                  </div>
                  <div className="bg-gray-50 p-8 rounded-3xl">
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-4">Craftsmanship</h4>
                    <p className="text-gray-500 text-sm font-light leading-relaxed">Our production process combines traditional techniques with modern precision engineering.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
                  {product.specs ? (
                    Object.entries(product.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center border-b border-gray-50 pb-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{key}</span>
                        <span className="text-sm font-medium text-gray-900">{value}</span>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Material</span>
                        <span className="text-sm font-medium text-gray-900">Premium Grade</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Authenticity</span>
                        <span className="text-sm font-medium text-gray-900">100% Genuine</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                  {/* Rating Summary */}
                  <div className="lg:col-span-4 space-y-10">
                    <div className="flex items-center space-x-6">
                      <div className="text-6xl font-bold tracking-tighter">{product.rating}</div>
                      <div>
                        <div className="flex space-x-1 mb-1">
                          {[1, 2, 3, 4, 5].map(i => (
                            <Star key={i} className={`w-4 h-4 ${i <= Math.floor(product.rating) ? 'fill-black stroke-none' : 'text-gray-200'}`} />
                          ))}
                        </div>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">124 Verified Reviews</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[5, 4, 3, 2, 1].map((stars) => {
                        const count = stars === 5 ? 85 : stars === 4 ? 24 : stars === 3 ? 10 : stars === 2 ? 3 : 2;
                        const percentage = (count / 124) * 100;
                        return (
                          <div key={stars} className="flex items-center space-x-4">
                            <span className="text-[10px] font-bold w-4">{stars}</span>
                            <div className="flex-grow h-1.5 bg-gray-100 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-black rounded-full" 
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                            <span className="text-[10px] font-bold text-gray-400 w-8">{count}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-8 border-t border-gray-50">
                      <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Write a Review</h4>
                      <div className="space-y-6">
                        <div className="flex space-x-2">
                          {[1, 2, 3, 4, 5].map(i => (
                            <button key={i} className="hover:scale-110 transition-transform">
                              <Star className="w-6 h-6 text-gray-200 hover:text-black" />
                            </button>
                          ))}
                        </div>
                        <textarea 
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm font-light focus:outline-none focus:border-black transition-all h-32 resize-none"
                          placeholder="What was your experience with this object?"
                        ></textarea>
                        <div className="flex items-center justify-between">
                           <button className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-black transition-colors">
                              <Camera className="w-5 h-5" />
                           </button>
                           <button className="bg-black text-white px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all">
                            Submit Review
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Individual Reviews */}
                  <div className="lg:col-span-8 space-y-12">
                    {MOCK_REVIEWS_LIST.map((review) => (
                      <div key={review.id} className="group border-b border-gray-50 pb-12 last:border-0">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <div className="flex space-x-1 mb-2">
                              {[1, 2, 3, 4, 5].map(i => (
                                <Star key={i} className={`w-3 h-3 ${i <= review.rating ? 'fill-black stroke-none' : 'text-gray-200'}`} />
                              ))}
                            </div>
                            <h4 className="text-lg font-bold tracking-tight mb-1">{review.title}</h4>
                            <div className="flex items-center space-x-3 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                              <span>{review.author}</span>
                              <div className="w-1 h-1 bg-gray-200 rounded-full"></div>
                              <span>{review.date}</span>
                            </div>
                          </div>
                          <div className="bg-gray-50 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-green-600 flex items-center space-x-1">
                            <ShieldCheck className="w-3 h-3" />
                            <span>Verified</span>
                          </div>
                        </div>
                        <p className="text-gray-500 font-light leading-relaxed mb-6">
                          {review.comment}
                        </p>
                        <div className="flex items-center space-x-6">
                          <button className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
                            <ThumbsUp className="w-3.5 h-3.5" />
                            <span>Helpful ({review.likes})</span>
                          </button>
                          <button className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Reply</span>
                          </button>
                        </div>
                      </div>
                    ))}
                    <button className="w-full py-6 border-2 border-dashed border-gray-100 rounded-[32px] text-xs font-bold uppercase tracking-widest text-gray-400 hover:border-black hover:text-black transition-all">
                      Load More Reviews
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="pt-24 border-t border-gray-100">
          <div className="flex items-end justify-between mb-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">You May Also Like</h2>
              <p className="text-gray-400 font-light">Complements to your current selection.</p>
            </div>
            <button 
              onClick={() => onNavigateToShop(product.category, null)}
              className="text-[10px] font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-gray-400 hover:border-gray-400 transition-colors"
            >
              View Shop
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map(p => (
              <ProductCard 
                key={p.id} 
                product={p} 
                onNavigate={onNavigateToProduct}
                onAddToCart={() => onAddToCart?.(1)}
                isWishlisted={isWishlisted}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
