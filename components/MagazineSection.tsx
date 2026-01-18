import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { AppView } from '../types';

interface MagazineSectionProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
  onGoToUpload: () => void;
}

export const MagazineSection: React.FC<MagazineSectionProps> = ({ products, onAddToCart, onProductClick, onGoToUpload }) => {
  if (products.length === 0) {
    return (
      <section className="py-20 px-4 max-w-7xl mx-auto text-center">
        <div className="bg-white p-12 rounded-[3rem] shadow-paper border-2 border-dashed border-pink-200 max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-slate-800 mb-4">Welcome to Digital Darling Co.</h2>
          <p className="text-slate-500 mb-8 text-lg">
            This shop is currently a blank canvas waiting for your creativity! 
            Start by uploading your first digital product.
          </p>
          <button 
            onClick={onGoToUpload}
            className="bg-slate-800 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-pink-500 transition-all shadow-lg hover:shadow-pink-200"
          >
            Upload Your First Product
          </button>
        </div>
      </section>
    );
  }

  const featured = products.slice(0, 3);
  const heroProduct = products[0];

  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      {/* Editorial Header */}
      <div className="text-center mb-16 relative">
        <span className="font-serif italic text-6xl text-slate-100 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 whitespace-nowrap select-none">
          Fresh Arrivals
        </span>
        <h2 className="relative z-10 font-serif text-4xl font-bold text-slate-800">
          The <span className="bg-gradient-to-r from-pink-200 to-transparent px-2 rounded-lg">Edit</span>
        </h2>
        <p className="relative z-10 mt-4 text-slate-500 font-sans max-w-lg mx-auto">
          Curated digital goods for the modern dreamer. Organize, decorate, and create with our latest pastel picks.
        </p>
      </div>

      {/* Magazine Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column - Large Feature */}
        <div className="lg:col-span-7 flex flex-col space-y-8">
          <div className="relative bg-white p-6 shadow-[10px_10px_0px_0px_#fbcfe8] border-2 border-slate-800 rounded-lg transform rotate-[-1deg] hover:rotate-0 transition-transform duration-500">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-yellow-200 rounded-full flex items-center justify-center border-2 border-slate-800 z-20">
              <span className="text-xl font-bold">★</span>
            </div>
            <img 
              src={heroProduct.image} 
              alt={heroProduct.name}
              className="w-full h-[500px] object-cover border-2 border-slate-100 mb-6 cursor-pointer"
              onClick={() => onProductClick(heroProduct)}
            />
            <div className="flex items-baseline justify-between">
              <h3 className="font-serif text-3xl font-bold text-slate-800">{heroProduct.name}</h3>
              <span className="font-sans font-bold text-xl text-pink-500">${heroProduct.price}</span>
            </div>
            <p className="mt-4 text-slate-600 leading-relaxed font-serif text-lg">{heroProduct.description}</p>
            <button 
              onClick={() => onAddToCart(heroProduct)}
              className="mt-6 w-full py-4 bg-slate-800 text-white font-bold uppercase tracking-widest hover:bg-pink-500 transition-colors"
            >
              Add to Bag
            </button>
          </div>
        </div>

        {/* Right Column - Vertical Stack */}
        <div className="lg:col-span-5 flex flex-col space-y-8 pt-12">
           {/* "Sticker" Decoration */}
           <div className="self-end transform rotate-12 bg-cyan-200 text-cyan-900 px-4 py-2 font-bold font-serif text-sm shadow-md z-10 -mb-4 mr-4 border-2 border-dashed border-cyan-400">
             Staff Pick!
           </div>
           
           {featured.slice(1).map((product, idx) => (
             <ProductCard 
               key={product.id} 
               product={product} 
               onAddToCart={onAddToCart}
               onClick={onProductClick}
               variant="magazine"
             />
           ))}

           {/* Newsletter Mini-Card */}
           <div className="bg-purple-100 p-6 rounded-3xl border-2 border-dashed border-purple-300 text-center">
             <h4 className="font-serif font-bold text-xl text-purple-900 mb-2">Join the Club</h4>
             <p className="text-purple-700 text-sm mb-4">Get free stickers every month!</p>
             <div className="flex gap-2">
               <input type="email" placeholder="email@darling.co" className="flex-1 px-3 py-2 rounded-lg border-none text-sm focus:outline-none" />
               <button className="bg-purple-500 text-white px-4 py-2 rounded-lg text-sm font-bold">Join</button>
             </div>
           </div>
        </div>

      </div>
    </section>
  );
};