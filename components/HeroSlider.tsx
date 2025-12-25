
import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    title: 'Welcome to StepBrand India',
    subtitle: 'Discover products that bring joy, comfort, and style',
    cta: 'Shop Now',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000',
  },
  {
    id: 2,
    title: 'New Arrivals',
    subtitle: 'Latest products just for you',
    cta: 'Explore',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=2000',
  },
  {
    id: 3,
    title: 'Trending Products',
    subtitle: 'Curated excellence for your modern lifestyle',
    cta: 'View Collection',
    image: 'https://images.unsplash.com/photo-1441984969175-ee5850d17897?auto=format&fit=crop&q=80&w=2000',
  },
];

interface HeroSliderProps {
  onShopClick?: () => void;
  onViewCollectionClick?: () => void;
}

const HeroSlider: React.FC<HeroSliderProps> = ({ onShopClick, onViewCollectionClick }) => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  }, []);

  const prev = () => {
    setCurrent((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [next, isPaused]);

  const handleCtaClick = (slideId: number) => {
    if (slideId === 3 && onViewCollectionClick) {
      onViewCollectionClick();
    } else if (onShopClick) {
      onShopClick();
    }
  };

  return (
    <section 
      className="relative h-[600px] lg:h-[800px] w-full overflow-hidden bg-gray-900"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="container mx-auto px-6 text-center text-white">
              <h1 className="mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700 text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight">
                {slide.title}
              </h1>
              <p className="mb-10 animate-in fade-in slide-in-from-bottom-8 delay-150 duration-700 text-lg md:text-xl font-light opacity-90 max-w-2xl mx-auto">
                {slide.subtitle}
              </p>
              <button 
                onClick={() => handleCtaClick(slide.id)}
                className="bg-white text-black px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-gray-100 transition-all animate-in fade-in slide-in-from-bottom-8 delay-300 duration-700 shadow-xl"
              >
                {slide.cta}
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      <button 
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-white/20 bg-black/10 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/20 transition-all"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>
      <button 
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-white/20 bg-black/10 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/20 transition-all"
      >
        <ArrowRight className="w-5 h-5" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-2 h-2 rounded-full transition-all ${
              idx === current ? 'bg-white w-8' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
