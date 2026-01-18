import React from 'react';
import { X, Trash2, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemove }) => {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#fff1f2] h-full shadow-2xl flex flex-col border-l-4 border-pink-200 animate-slide-in-right">
        
        <div className="p-6 border-b border-pink-200 flex justify-between items-center bg-white">
          <h2 className="font-serif text-2xl font-bold text-slate-800">Your Bag</h2>
          <button onClick={onClose} className="hover:text-pink-500 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <p className="font-serif text-xl italic mb-2">It's empty here...</p>
              <p className="text-sm">Time to find something cute!</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-pink-100">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-slate-100" />
                <div className="flex-1">
                  <h3 className="font-serif font-bold text-slate-800 text-sm mb-1">{item.name}</h3>
                  <p className="text-xs text-slate-500 mb-2 uppercase tracking-wide">{item.category}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-pink-500">${item.price.toFixed(2)}</span>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-slate-400 hover:text-red-400 transition-colors p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-white border-t border-pink-200">
          <div className="flex justify-between mb-4 text-lg font-serif font-bold text-slate-800">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="w-full bg-slate-800 text-white py-4 rounded-full font-bold uppercase tracking-widest hover:bg-pink-500 transition-all flex items-center justify-center group">
            Checkout
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </div>

      </div>
    </div>
  );
};