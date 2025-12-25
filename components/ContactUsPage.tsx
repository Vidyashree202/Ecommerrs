
import React from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import Breadcrumbs from './Breadcrumbs';

interface ContactUsPageProps {
  onNavigate: (page: string) => void;
}

const ContactUsPage: React.FC<ContactUsPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <Breadcrumbs items={['Home', 'Contact Us']} onNavigate={onNavigate} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mt-12">
          {/* Left Column: Info */}
          <div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">Get in touch.</h1>
            <p className="text-xl text-gray-500 font-light leading-relaxed mb-16 max-w-lg">
              We're here to assist you with any questions about our objects, orders, or collaborative opportunities.
            </p>

            <div className="space-y-12">
              <div className="flex items-start space-x-6 group cursor-pointer">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 group-hover:bg-black group-hover:text-white transition-all duration-300">
                  <Mail className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Email Us</h3>
                  <p className="text-lg font-medium">studio@lumina.design</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group cursor-pointer">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 group-hover:bg-black group-hover:text-white transition-all duration-300">
                  <Phone className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Call Us</h3>
                  <p className="text-lg font-medium">+1 (800) 555-0123</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group cursor-pointer">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 group-hover:bg-black group-hover:text-white transition-all duration-300">
                  <MapPin className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Visit Studio</h3>
                  <p className="text-lg font-medium leading-relaxed">
                    124 Design District<br />
                    Zurich, CH 8001
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Simple Form */}
          <div className="bg-[#F5F5F7] p-8 md:p-12 rounded-[40px]">
            <h2 className="text-2xl font-bold mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-3">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white border border-gray-100 rounded-2xl px-6 py-4 text-sm font-light focus:outline-none focus:ring-1 focus:ring-black transition-all"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-3">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-white border border-gray-100 rounded-2xl px-6 py-4 text-sm font-light focus:outline-none focus:ring-1 focus:ring-black transition-all"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-3">Your Message</label>
                <textarea 
                  rows={5}
                  className="w-full bg-white border border-gray-100 rounded-2xl px-6 py-4 text-sm font-light focus:outline-none focus:ring-1 focus:ring-black transition-all resize-none"
                  placeholder="How can we help?"
                ></textarea>
              </div>
              <button className="w-full bg-black text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-3 hover:bg-gray-900 transition-all shadow-xl shadow-black/5">
                <span>Send Message</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUsPage;
