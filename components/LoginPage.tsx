
import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Chrome, Apple, Eye, EyeOff } from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: () => void;
  onNavigateHome: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onNavigateHome }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful authentication
    onLoginSuccess();
    onNavigateHome();
  };

  return (
    <div className="min-h-screen pt-20 flex bg-white">
      {/* Left Pane: Brand Image (Hidden on Mobile) */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Fashion" 
          className="w-full h-full object-cover grayscale brightness-75"
        />
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 flex flex-col justify-end p-20 text-white">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] mb-4 opacity-70">StepBrand India Est. 2024</span>
          <h2 className="text-6xl font-black tracking-tighter leading-none mb-6 italic">
            Elegance <br /> In Every <br /> Detail.
          </h2>
          <p className="text-lg font-light opacity-80 max-w-md leading-relaxed">
            Join our collective for a curated experience of modern essentials and exclusive collections.
          </p>
        </div>
      </div>

      {/* Right Pane: Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-24 bg-white">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4">
              {activeTab === 'login' ? 'Welcome Back' : 'Join the Collective'}
            </h1>
            <p className="text-gray-400 font-light">
              {activeTab === 'login' 
                ? 'Enter your credentials to access your curated dashboard.' 
                : 'Create an account to track orders and save your favorites.'}
            </p>
          </div>

          {/* Tab Toggle */}
          <div className="flex bg-gray-50 p-1 rounded-2xl mb-10">
            <button 
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded-xl transition-all ${
                activeTab === 'login' ? 'bg-white text-black shadow-sm' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              Login
            </button>
            <button 
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded-xl transition-all ${
                activeTab === 'register' ? 'bg-white text-black shadow-sm' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              Register
            </button>
          </div>

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {activeTab === 'register' && (
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-black transition-colors" />
                  <input 
                    type="text" 
                    required
                    placeholder="John Doe"
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:outline-none focus:bg-white focus:border-black transition-all"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-black transition-colors" />
                <input 
                  type="email" 
                  required
                  placeholder="name@example.com"
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:outline-none focus:bg-white focus:border-black transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Password</label>
                {activeTab === 'login' && (
                  <button type="button" className="text-[10px] font-bold uppercase tracking-widest text-black hover:opacity-50 transition-opacity">
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-black transition-colors" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-12 text-sm font-medium focus:outline-none focus:bg-white focus:border-black transition-all"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-black transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-black text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-3 hover:bg-gray-900 transition-all shadow-xl shadow-black/10 group mt-8"
            >
              <span>{activeTab === 'login' ? 'Sign In' : 'Create Account'}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>

          {/* Social Divider */}
          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-widest">
              <span className="bg-white px-4 text-gray-400">Or continue with</span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center space-x-3 py-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors">
              <Chrome className="w-4 h-4" />
              <span className="text-[11px] font-bold uppercase tracking-widest">Google</span>
            </button>
            <button className="flex items-center justify-center space-x-3 py-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors">
              <Apple className="w-4 h-4" />
              <span className="text-[11px] font-bold uppercase tracking-widest">Apple</span>
            </button>
          </div>

          <p className="mt-12 text-center text-[11px] text-gray-400 font-light leading-relaxed">
            By continuing, you agree to StepBrand India's <br />
            <a href="#" className="underline text-black font-medium">Terms of Service</a> and <a href="#" className="underline text-black font-medium">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
