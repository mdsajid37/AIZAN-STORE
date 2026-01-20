
import React, { useState } from 'react';
import { Search, ShoppingBag, User, Heart, Menu, X } from 'lucide-react';
import { STORE_NAME } from '../constants';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-500 hover:text-black transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Nav Links (Desktop) */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide">
            <a href="#" className="hover:text-amber-600 transition-colors uppercase">Perfumes</a>
            <a href="#" className="hover:text-amber-600 transition-colors uppercase">Skincare</a>
            <a href="#" className="hover:text-amber-600 transition-colors uppercase">Makeup</a>
          </div>

          {/* Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <a href="/" className="text-3xl font-serif font-bold tracking-tighter text-black">
              {STORE_NAME}
            </a>
          </div>

          {/* Action Icons */}
          <div className="flex items-center space-x-5">
            <button className="hidden sm:block text-gray-500 hover:text-black transition-colors">
              <Search size={22} />
            </button>
            <button className="hidden sm:block text-gray-500 hover:text-black transition-colors">
              <Heart size={22} />
            </button>
            <button className="text-gray-500 hover:text-black transition-colors">
              <User size={22} />
            </button>
            <button 
              onClick={onCartClick}
              className="group relative flex items-center justify-center p-2 text-gray-500 hover:text-black transition-colors"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 h-4 w-4 bg-amber-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="px-4 py-6 space-y-4">
            <a href="#" className="block text-lg font-medium">Perfumes</a>
            <a href="#" className="block text-lg font-medium">Skincare</a>
            <a href="#" className="block text-lg font-medium">Makeup</a>
            <a href="#" className="block text-lg font-medium">New Arrivals</a>
            <div className="pt-4 border-t flex space-x-6">
              <Heart size={22} />
              <Search size={22} />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
