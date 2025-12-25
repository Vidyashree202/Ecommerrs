
import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, Minus, Plus, ArrowRight, Loader2 } from 'lucide-react';
import { Product } from '../types';
import { MOCK_PRODUCTS } from '../constants';

interface CartItem {
  id: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onNavigateToProduct: (id: string) => void;
  onCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  onRemove, 
  onUpdateQuantity,
  onNavigateToProduct,
  onCheckout
}) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const cartProducts = cartItems.map(item => {
    const product = MOCK_PRODUCTS.find(p => p.id === item.id);
    return product ? { ...product, cartQuantity: item.quantity } : null;
  }).filter((p): p is Product & { cartQuantity: number } => p !== null);

  const subtotal = cartProducts.reduce((acc, p) => acc + (p.price * p.cartQuantity), 0);
  const shipping = subtotal > 5000 ? 0 : 99;
  const total = subtotal + shipping;

  const handleCheckoutClick = async () => {
    setIsProcessing(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    onCheckout();
    setIsProcessing(false);
  };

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
            <ShoppingBag className="w-5 h-5" />
            <h2 className="text-xl font-bold tracking-tight">Your Bag</h2>
            <span className="bg-black text-white text-[10px] font-bold px-2 py-1 rounded-full">
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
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
          {cartProducts.length > 0 ? (
            <div className="space-y-10">
              {cartProducts.map((product) => (
                <div key={product.id} className="flex space-x-6 group">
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
                    <h3 className="font-bold text-sm mb-4 leading-tight">{product.name}</h3>
                    
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center space-x-4 bg-gray-50 rounded-full px-4 py-2 border border-gray-100">
                        <button 
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          className="hover:text-black text-gray-400 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{product.cartQuantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          className="hover:text-black text-gray-400 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="font-bold text-base">₹{product.price * product.cartQuantity}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-8 h-8 text-gray-200 stroke-[1.5]" />
              </div>
              <h3 className="text-xl font-bold mb-2">Your bag is empty</h3>
              <p className="text-gray-400 font-light text-sm mb-8 max-w-[200px]">
                Looks like you haven't added anything to your bag yet.
              </p>
              <button 
                onClick={onClose}
                className="bg-black text-white px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
              >
                Go to Shop
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {cartProducts.length > 0 && (
          <div className="p-8 border-t border-gray-100 bg-gray-50/50">
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span>
                <span className="font-medium text-black">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Shipping</span>
                <span className="font-medium text-black">{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
              <div className="pt-4 border-t border-gray-100 flex justify-between items-end">
                <span className="text-base font-bold">Total</span>
                <div className="text-right">
                  <span className="block text-2xl font-black tracking-tight">₹{total}</span>
                  <span className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">Incl. all taxes</span>
                </div>
              </div>
            </div>
            
            <button 
              disabled={isProcessing}
              onClick={handleCheckoutClick}
              className="w-full bg-black text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-3 hover:bg-gray-900 transition-all shadow-xl shadow-black/10 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <span>Secure Checkout</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
