
import React from 'react';
import { User } from 'lucide-react';
import { Vendor } from '../types';

interface VendorCardProps {
  vendor: Vendor;
}

const VendorCard: React.FC<VendorCardProps> = ({ vendor }) => {
  return (
    <div className="group bg-white p-8 rounded-3xl border border-gray-100 transition-all duration-500 hover:shadow-xl hover:shadow-gray-100 hover:border-black/5 flex items-center space-x-6">
      <div className="w-16 h-16 rounded-2xl bg-[#F5F5F7] flex items-center justify-center text-gray-400 group-hover:bg-black group-hover:text-white transition-colors duration-500">
        <User className="w-6 h-6 stroke-[1.5]" />
      </div>
      <div className="text-left">
        <h3 className="font-bold text-lg mb-1">{vendor.name}</h3>
        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{vendor.productCount} Products</p>
      </div>
    </div>
  );
};

export default VendorCard;
