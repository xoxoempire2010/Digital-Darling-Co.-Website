import React from 'react';
import { Product } from '../types';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onClick: (product: Product) => void;
  variant?: 'standard' | 'magazine';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onClick, variant = 'standard' }) => {
  const isMagazine = variant === 'magazine';

  return (
    <div 
      className={`
        group relative bg-white border-2 border-slate-100 overflow-hidden transition-all duration-300
        ${isMagazine ? 'rounded-none shadow-paper hover:shadow-paper-hover' : 'rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1'}
      `}
      onClick={() => onClick(product)}
    >
      {/* Tape Effect for Magazine Style */}
      {isMagazine && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-rose-100/80 rotate-1 shadow-sm z-10 backdrop-blur-sm"></div>
      )}

      {/* Image Container */}
      <div className={`relative overflow-hidden ${isMagazine ? 'aspect-[3/4]' : 'aspect-square'}`}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.isNew && (
          <div className="absolute top-4 left-4 bg-lime-300 text-lime-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider rotate-[-5deg] shadow-sm">
            New Arrival
          </div>
        )}
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="bg-white text-slate-800 p-3 rounded-full shadow-lg hover:bg-pink-500 hover:text-white transition-all transform hover:scale-110"
          >
            <Plus size={24} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{product.category}</p>
          <p className="font-serif font-bold text-lg text-slate-800">${product.price.toFixed(2)}</p>
        </div>
        <h3 className={`font-serif text-slate-800 leading-tight group-hover:text-pink-600 transition-colors ${isMagazine ? 'text-2xl mb-2' : 'text-lg mb-1'}`}>
          {product.name}
        </h3>
        {isMagazine && (
          <p className="text-slate-500 text-sm line-clamp-2">{product.description}</p>
        )}
      </div>
    </div>
  );
};