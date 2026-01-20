
import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { PRODUCTS, STORE_NAME } from './constants';
import { Product, CartItem } from './types';
// Fixed: Added ShoppingBag to the lucide-react imports
import { Star, Instagram, Facebook, Twitter, Mail, ShoppingBag } from 'lucide-react';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))], []);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen">
      <Navbar cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      
      <main className="pt-20">
        <Hero />

        {/* Categories Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-serif font-bold mb-4">Curated Selections</h3>
              <p className="text-gray-500 max-w-xl mx-auto">Explore our range of premium perfumes, high-end skincare, and artisanal cosmetics designed for the discerning individual.</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-8 py-2 text-xs font-bold uppercase tracking-widest transition-all duration-300 border rounded-full ${
                    activeCategory === cat 
                      ? 'bg-black text-white border-black scale-105 shadow-md' 
                      : 'bg-transparent text-gray-500 border-gray-200 hover:border-black hover:text-black'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                />
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="space-y-4">
                <div className="w-16 h-16 bg-white shadow-sm flex items-center justify-center mx-auto rounded-full">
                  <Star className="text-amber-600" size={32} />
                </div>
                <h4 className="text-lg font-bold">Authenticity Guaranteed</h4>
                <p className="text-sm text-gray-500">Every product is sourced directly from licensed global distributors to ensure 100% authenticity.</p>
              </div>
              <div className="space-y-4">
                <div className="w-16 h-16 bg-white shadow-sm flex items-center justify-center mx-auto rounded-full">
                  <ShoppingBag className="text-amber-600" size={32} />
                </div>
                <h4 className="text-lg font-bold">Premium Packaging</h4>
                <p className="text-sm text-gray-500">Your luxury items arrive in signature boutique-style packaging, perfect for gifting yourself or others.</p>
              </div>
              <div className="space-y-4">
                <div className="w-16 h-16 bg-white shadow-sm flex items-center justify-center mx-auto rounded-full">
                  <Mail className="text-amber-600" size={32} />
                </div>
                <h4 className="text-lg font-bold">Priority Support</h4>
                <p className="text-sm text-gray-500">Our concierge service is available to help you find your signature scent or perfect skincare routine.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20 bg-black text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-600/10 skew-x-12 translate-x-1/2" />
          <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
            <h3 className="text-3xl font-serif mb-6 italic">Join the AIZAN Circle</h3>
            <p className="text-gray-400 mb-8 uppercase tracking-[0.2em] text-sm">Subscribe for early access to new launches and exclusive offers.</p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 bg-white/10 border border-white/20 px-6 py-4 outline-none focus:bg-white/20 transition-all rounded-sm"
              />
              <button className="bg-white text-black px-10 py-4 font-bold uppercase tracking-widest hover:bg-amber-600 hover:text-white transition-all rounded-sm">
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6 italic">{STORE_NAME}</h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                Redefining luxury beauty in the heart of Bangladesh. We bring the world's most exclusive fragrance and skincare brands right to your doorstep.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="p-2 bg-gray-50 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-full transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="p-2 bg-gray-50 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-full transition-all">
                  <Facebook size={20} />
                </a>
                <a href="#" className="p-2 bg-gray-50 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-full transition-all">
                  <Twitter size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h5 className="font-bold uppercase tracking-widest text-xs mb-6">Customer Care</h5>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-amber-600 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-amber-600 transition-colors">Track My Order</a></li>
                <li><a href="#" className="hover:text-amber-600 transition-colors">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-amber-600 transition-colors">FAQs</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold uppercase tracking-widest text-xs mb-6">Explore</h5>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-amber-600 transition-colors">Store Locator</a></li>
                <li><a href="#" className="hover:text-amber-600 transition-colors">About AIZAN</a></li>
                <li><a href="#" className="hover:text-amber-600 transition-colors">Gift Cards</a></li>
                <li><a href="#" className="hover:text-amber-600 transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold uppercase tracking-widest text-xs mb-6">Contact</h5>
              <ul className="space-y-4 text-sm text-gray-500">
                <li className="flex items-start space-x-3">
                  <Mail size={16} className="mt-1 flex-shrink-0" />
                  <span>concierge@aizanstore.com</span>
                </li>
                <li>Dhaka, Bangladesh</li>
                <li>Support Hours: 10AM - 10PM</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-50 pt-10 text-center">
            <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} {STORE_NAME}. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
    </div>
  );
};

export default App;
