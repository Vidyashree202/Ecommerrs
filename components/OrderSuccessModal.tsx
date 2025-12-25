
import React from 'react';
import { Check, ArrowRight, Package, Home } from 'lucide-react';

interface OrderSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContinueShopping: () => void;
}

const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ isOpen, onClose, onContinueShopping }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-white/80 backdrop-blur-xl animate-in fade-in duration-500">
      <div className="w-full max-w-xl bg-white border border-gray-100 shadow-2xl rounded-[40px] overflow-hidden animate-in slide-in-from-bottom-12 duration-700 delay-100">
        <div className="p-12 text-center">
          <div className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-black/20">
            <Check className="w-10 h-10 stroke-[3]" />
          </div>
          
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400 mb-4 inline-block">Order Confirmed</span>
          <h2 className="text-4xl font-bold tracking-tight mb-6">Thank you for your order.</h2>
          <p className="text-gray-500 font-light leading-relaxed mb-12">
            Your purchase has been successfully processed. We've sent a confirmation email with your order details and tracking information.
          </p>

          <div className="bg-gray-50 rounded-[32px] p-8 mb-12 flex flex-col sm:flex-row gap-8 text-left">
            <div className="flex-1 space-y-2">
              <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Order Number</p>
              <p className="font-bold text-sm">#STEP-{(Math.floor(Math.random() * 90000) + 10000)}</p>
            </div>
            <div className="flex-1 space-y-2">
              <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Expected Delivery</p>
              <p className="font-bold text-sm">3 - 5 Business Days</p>
            </div>
            <div className="flex-1 space-y-2">
              <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Status</p>
              <div className="flex items-center space-x-2 text-green-600">
                <Package className="w-3.5 h-3.5" />
                <span className="font-bold text-[10px] uppercase tracking-widest">Processing</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onContinueShopping}
              className="flex-1 bg-black text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-3 hover:bg-gray-800 transition-all shadow-xl shadow-black/10 group"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button 
              onClick={onClose}
              className="flex-1 bg-gray-50 text-black py-5 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-3 hover:bg-gray-100 transition-all"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessModal;
