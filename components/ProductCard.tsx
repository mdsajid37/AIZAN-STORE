
import React from 'react';
import { ShoppingBag, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative flex flex-col bg-white overflow-hidden transition-all duration-500">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur rounded-full text-gray-500 hover:text-red-500 transition-colors transform translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300">
          <Heart size={20} />
        </button>

        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <button 
            onClick={() => onAddToCart(product)}
            className="w-full py-3 bg-black text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-amber-600 transition-colors"
          >
            <ShoppingBag size={16} />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="pt-4 pb-6 px-1 text-center">
        <p className="text-[10px] text-amber-700 font-bold uppercase tracking-widest mb-1">{product.brand}</p>
        <h3 className="text-base font-medium text-gray-900 group-hover:text-amber-600 transition-colors cursor-pointer mb-2">
          {product.name}
        </h3>
        <p className="text-sm font-semibold text-gray-800">
          ৳{product.price.toLocaleString()}
        </p>
      </div>
    </div>
  );
};
