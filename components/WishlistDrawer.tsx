
import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { MOCK_PRODUCTS } from '../constants';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistIds: string[];
  onRemove: (id: string) => void;
  onNavigateToProduct: (id: string) => void;
  onAddToCart: (name: string) => void;
}

const WishlistDrawer: React.FC<WishlistDrawerProps> = ({ 
  isOpen, 
  onClose, 
  wishlistIds, 
  onRemove, 
  onNavigateToProduct,
  onAddToCart
}) => {
  const wishlistedProducts = MOCK_PRODUCTS.filter(p => wishlistIds.includes(p.id));

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[90] shadow-2xl transition-transform duration-500 ease-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-8 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Heart className="w-5 h-5 fill-black stroke-none" />
            <h2 className="text-xl font-bold tracking-tight">Wishlist</h2>
            <span className="bg-gray-100 text-[10px] font-bold px-2 py-1 rounded-full">{wishlistedProducts.length}</span>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto no-scrollbar p-8">
          {wishlistedProducts.length > 0 ? (
            <div className="space-y-8">
              {wishlistedProducts.map((product) => (
                <div key={product.id} className="group flex space-x-6">
                  <div 
                    className="w-24 h-32 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0 cursor-pointer"
                    onClick={() => {
                      onNavigateToProduct(product.id);
                      onClose();
                    }}
                  >
                    <img 
                      src={product.imageUrl} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{product.brand}</p>
                      <button 
                        onClick={() => onRemove(product.id)}
                        className="text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <h3 
                      className="font-bold text-sm mb-2 group-hover:underline cursor-pointer"
                      onClick={() => {
                        onNavigateToProduct(product.id);
                        onClose();
                      }}
                    >
                      {product.name}
                    </h3>
                    <p className="font-bold text-base mb-4">₹{product.price}</p>
                    
                    <button 
                      onClick={() => onAddToCart(product.name)}
                      className="mt-auto text-[10px] font-bold uppercase tracking-widest flex items-center space-x-2 text-black border-b border-black pb-1 w-fit hover:text-gray-400 hover:border-gray-400 transition-colors"
                    >
                      <span>Add to Bag</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-gray-200 stroke-[1.5]" />
              </div>
              <h3 className="text-xl font-bold mb-2">Nothing here yet</h3>
              <p className="text-gray-400 font-light text-sm mb-8 max-w-[200px]">
                Save items you love to find them easily later.
              </p>
              <button 
                onClick={onClose}
                className="bg-black text-white px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
              >
                Start Shopping
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {wishlistedProducts.length > 0 && (
          <div className="p-8 border-t border-gray-100">
            <button 
              className="w-full bg-black text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-3 hover:bg-gray-900 transition-all shadow-xl shadow-black/5"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add All to Bag</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default WishlistDrawer;
