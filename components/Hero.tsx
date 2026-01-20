
import React from 'react';
import { COVER_PHOTO } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax-like effect */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000"
        style={{ 
          backgroundImage: `url(${COVER_PHOTO})`,
          filter: 'brightness(0.85)'
        }}
      />
      
      {/* Overlay Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h2 className="text-amber-200 text-sm font-bold tracking-[0.3em] uppercase mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
          The Art of Luxury
        </h2>
        <h1 className="text-5xl md:text-7xl font-serif text-white mb-8 leading-tight animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
          Experience the <br /> Essence of Elegance
        </h1>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
          <button className="w-full sm:w-auto px-10 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300 rounded-sm">
            Shop New Arrivals
          </button>
          <button className="w-full sm:w-auto px-10 py-4 border-2 border-white text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 rounded-sm">
            Discover Story
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <span className="text-white/60 text-[10px] uppercase tracking-[0.2em] mb-2">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
};
