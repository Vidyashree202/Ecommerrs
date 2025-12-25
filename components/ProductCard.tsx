
import React from 'react';
import { Heart, Plus, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onNavigate?: (productId: string) => void;
  onAddToCart?: () => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (e: React.MouseEvent) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onNavigate, 
  onAddToCart,
  isWishlisted = false,
  onToggleWishlist
}) => {
  const handleCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart();
    }
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleWishlist) {
      onToggleWishlist(e);
    }
  };

  return (
    <div 
      className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-gray-100 cursor-pointer"
      onClick={() => onNavigate?.(product.id)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[#F5F5F7]">
        {/* Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-black text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
              NEW
            </span>
          )}
          {product.discount && (
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
              -{product.discount}%
            </span>
          )}
        </div>

        <button 
          className={`absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center transition-all duration-300 hover:bg-white border border-gray-100 ${
            isWishlisted ? 'opacity-100 scale-110 shadow-md' : 'opacity-0 group-hover:opacity-100 scale-100'
          }`}
          onClick={handleWishlistClick}
        >
          <Heart className={`w-4 h-4 transition-colors ${isWishlisted ? 'fill-red-500 stroke-red-500' : 'stroke-[1.5]'}`} />
        </button>
        
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-500 z-10">
          <button 
            className="w-full bg-black text-white py-3 rounded-xl flex items-center justify-center space-x-2 text-sm font-medium shadow-lg hover:bg-gray-900 transition-colors"
            onClick={handleCartClick}
          >
            <Plus className="w-4 h-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-grow p-6">
        <div className="flex justify-between items-start mb-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">{product.category}</p>
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 fill-yellow-400 stroke-none" />
            <span className="text-[11px] font-semibold">{product.rating}</span>
          </div>
        </div>
        <h3 className="text-base font-medium text-gray-900 mb-1 leading-snug">{product.name}</h3>
        <p className="text-xs text-gray-500 mb-4 italic font-light">by {product.brand}</p>
        
        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
            )}
            <p className="text-lg font-bold tracking-tight">₹{product.price}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
