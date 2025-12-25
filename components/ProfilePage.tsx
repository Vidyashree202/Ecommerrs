
import React, { useState } from 'react';
import { 
  User, Package, MapPin, Shield, LogOut, 
  ChevronRight, Calendar, Star, Clock, CheckCircle2 
} from 'lucide-react';
import { MOCK_USER, MOCK_ORDERS } from '../constants';
import Breadcrumbs from './Breadcrumbs';

interface ProfilePageProps {
  onLogout: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onLogout }) => {
  const [activeSection, setActiveSection] = useState<'overview' | 'orders' | 'addresses' | 'security'>('overview');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'text-green-600 bg-green-50';
      case 'Shipped': return 'text-blue-600 bg-blue-50';
      case 'Processing': return 'text-amber-600 bg-amber-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'orders':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold tracking-tight mb-8">Order History</h2>
            {MOCK_ORDERS.length > 0 ? (
              MOCK_ORDERS.map((order) => (
                <div key={order.id} className="bg-white border border-gray-100 rounded-[32px] overflow-hidden hover:shadow-xl hover:shadow-gray-100 transition-all duration-500 group">
                  <div className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-50 bg-gray-50/30">
                    <div className="flex items-center space-x-6">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                        <Package className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Order ID</p>
                        <p className="font-bold text-sm">{order.id}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-8 items-center">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Date</p>
                        <p className="text-sm font-medium">{order.date}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Total</p>
                        <p className="text-sm font-bold">₹{order.total}</p>
                      </div>
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex -space-x-4 mb-6">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="w-14 h-18 rounded-xl border-4 border-white overflow-hidden shadow-sm bg-gray-50">
                          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" title={item.name} />
                        </div>
                      ))}
                    </div>
                    <button className="text-[10px] font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-gray-400 hover:border-gray-400 transition-all">
                      View Order Details
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center bg-gray-50 rounded-[40px]">
                <Package className="w-12 h-12 text-gray-200 mx-auto mb-6" />
                <p className="text-gray-400 font-light">You haven't placed any orders yet.</p>
              </div>
            )}
          </div>
        );

      case 'addresses':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-end mb-8">
              <h2 className="text-2xl font-bold tracking-tight">Address Book</h2>
              <button className="text-[10px] font-bold uppercase tracking-widest bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-all shadow-lg shadow-black/10">
                Add New Address
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-8 border-2 border-black rounded-[32px] relative">
                <span className="absolute top-8 right-8 bg-black text-white px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest">Default</span>
                <h3 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-4">Home</h3>
                <p className="text-lg font-bold mb-1">{MOCK_USER.name}</p>
                <p className="text-gray-500 font-light leading-relaxed mb-6">
                  124 Design District, Sector 5<br />
                  Gurgaon, Haryana, 122001<br />
                  India
                </p>
                <div className="flex space-x-6">
                  <button className="text-[10px] font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-gray-400 hover:border-gray-400 transition-all">Edit</button>
                  <button className="text-[10px] font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-gray-400 hover:border-gray-400 transition-all">Remove</button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'overview':
      default:
        return (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-8">Personal Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    defaultValue={MOCK_USER.name}
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 text-sm font-medium focus:outline-none focus:bg-white focus:border-black transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    defaultValue={MOCK_USER.email}
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 text-sm font-medium focus:outline-none focus:bg-white focus:border-black transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    defaultValue={MOCK_USER.phone}
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 text-sm font-medium focus:outline-none focus:bg-white focus:border-black transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Account Tier</label>
                  <div className="w-full bg-gray-100 border border-gray-100 rounded-2xl py-4 px-6 text-sm font-bold flex items-center space-x-2 text-gray-500">
                    <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                    <span>{MOCK_USER.tier} Member</span>
                  </div>
                </div>
              </div>
              <button className="mt-10 bg-black text-white px-10 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl shadow-black/10">
                Save Changes
              </button>
            </div>

            <div className="pt-12 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="bg-gray-50 p-8 rounded-[32px]">
                <Clock className="w-6 h-6 mb-4 text-gray-400" />
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Member Since</p>
                <p className="text-lg font-bold">{MOCK_USER.memberSince}</p>
              </div>
              <div className="bg-gray-50 p-8 rounded-[32px]">
                <CheckCircle2 className="w-6 h-6 mb-4 text-gray-400" />
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Verified Account</p>
                <p className="text-lg font-bold">Email & SMS</p>
              </div>
              <div className="bg-gray-50 p-8 rounded-[32px]">
                <Shield className="w-6 h-6 mb-4 text-gray-400" />
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Privacy Level</p>
                <p className="text-lg font-bold">Strict High</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <Breadcrumbs items={['Home', 'Account', 'Profile']} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mt-12">
          {/* Sidebar */}
          <aside className="lg:col-span-3 space-y-12">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="relative w-32 h-32 mb-6 group cursor-pointer">
                <div className="absolute inset-0 rounded-full border-4 border-black border-t-transparent animate-spin-slow opacity-0 group-hover:opacity-20 transition-opacity"></div>
                <img 
                  src={MOCK_USER.avatarUrl} 
                  alt={MOCK_USER.name} 
                  className="w-full h-full rounded-full object-cover shadow-2xl border-4 border-white"
                />
              </div>
              <h1 className="text-3xl font-bold tracking-tight mb-2">{MOCK_USER.name}</h1>
              <p className="text-gray-400 font-light text-sm flex items-center space-x-2">
                <Calendar className="w-3 h-3" />
                <span>Since {MOCK_USER.memberSince}</span>
              </p>
            </div>

            <nav className="flex flex-col space-y-2">
              {[
                { id: 'overview', name: 'Profile Overview', icon: <User className="w-4 h-4" /> },
                { id: 'orders', name: 'Order History', icon: <Package className="w-4 h-4" /> },
                { id: 'addresses', name: 'Address Book', icon: <MapPin className="w-4 h-4" /> },
                { id: 'security', name: 'Security & Access', icon: <Shield className="w-4 h-4" /> },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id as any)}
                  className={`flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-300 group ${
                    activeSection === item.id 
                      ? 'bg-black text-white shadow-xl shadow-black/10' 
                      : 'hover:bg-gray-50 text-gray-500 hover:text-black'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    {item.icon}
                    <span className="text-xs font-bold uppercase tracking-widest">{item.name}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${activeSection === item.id ? 'translate-x-0' : '-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                </button>
              ))}
              <button
                onClick={onLogout}
                className="flex items-center space-x-4 px-6 py-4 rounded-2xl text-red-500 hover:bg-red-50 transition-all group mt-8"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest">Sign Out</span>
              </button>
            </nav>
          </aside>

          {/* Content Area */}
          <main className="lg:col-span-9">
            <div className="max-w-4xl">
              {renderSection()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
