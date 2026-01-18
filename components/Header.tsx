import React from 'react';
import { ShoppingBag, Heart, Menu, Sparkles, Upload } from 'lucide-react';
import { AppView } from '../types';

interface HeaderProps {
  cartCount: number;
  setView: (view: AppView) => void;
  toggleCart: () => void;
  toggleAI: () => void;
}

export const Header: React.FC<HeaderProps> = ({ cartCount, setView, toggleCart, toggleAI }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b-2 border-dashed border-pastel-pinkDark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div 
            className="flex-shrink-0 cursor-pointer group"
            onClick={() => setView(AppView.HOME)}
          >
            <h1 className="font-serif text-3xl font-bold text-slate-800 tracking-tighter group-hover:text-pink-500 transition-colors">
              Digital <span className="italic text-pink-500 group-hover:text-slate-800">Darling</span> Co.
            </h1>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 font-sans font-medium text-slate-600">
            <button onClick={() => setView(AppView.HOME)} className="hover:text-pink-500 transition-colors">Journal</button>
            <button onClick={() => setView(AppView.SHOP)} className="hover:text-pink-500 transition-colors">Shop All</button>
            <button onClick={() => setView(AppView.ABOUT)} className="hover:text-pink-500 transition-colors">My Story</button>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
             <button 
               onClick={() => setView(AppView.UPLOAD)}
               className="hidden md:flex items-center space-x-1 text-slate-600 hover:text-pink-500 transition-colors"
               title="Sell Digital Product"
             >
               <Upload size={20} />
               <span className="font-medium text-sm">Sell</span>
             </button>

             <button 
              onClick={toggleAI}
              className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-indigo-100 to-purple-100 px-4 py-2 rounded-full hover:shadow-md transition-all text-indigo-700 font-medium"
            >
              <Sparkles size={18} />
              <span>Ask Darling</span>
            </button>

            <button className="text-slate-600 hover:text-pink-500 transition-colors">
              <Heart size={24} />
            </button>
            
            <button 
              onClick={toggleCart}
              className="relative text-slate-600 hover:text-pink-500 transition-colors"
            >
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button className="md:hidden text-slate-600">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};