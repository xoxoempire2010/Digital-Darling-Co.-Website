import React, { useState } from 'react';
import { PRODUCTS as INITIAL_PRODUCTS, CATEGORIES } from './constants';
import { Product, CartItem, AppView, Review } from './types';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { MagazineSection } from './components/MagazineSection';
import { CartDrawer } from './components/CartDrawer';
import { AIStylist } from './components/AIStylist';
import { ReviewSection } from './components/ReviewSection';
import { ArrowLeft, UploadCloud, Image as ImageIcon, FileText } from 'lucide-react';

// Extracted Component to fix Hook Violation
const UploadView: React.FC<{ onSubmit: (e: React.FormEvent<HTMLFormElement>) => void }> = ({ onSubmit }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [pdfName, setPdfName] = useState<string | null>(null);

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white p-8 rounded-[2rem] shadow-paper border border-pink-100 relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 rounded-t-[2rem]"></div>
        
        <div className="text-center mb-8">
           <h2 className="font-serif text-3xl font-bold text-slate-800">Upload Digital Product</h2>
           <p className="text-slate-500 mt-2">Share your creation with the world (as a PDF!)</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Product Name</label>
              <input required name="name" type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-pink-100 focus:border-pink-300 focus:outline-none transition-colors" placeholder="e.g. My Cute Planner" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Price ($)</label>
              <input required name="price" type="number" step="0.01" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-pink-100 focus:border-pink-300 focus:outline-none transition-colors" placeholder="0.00" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Category</label>
            <select name="category" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-pink-100 focus:border-pink-300 focus:outline-none transition-colors">
              {CATEGORIES.filter(c => c !== 'All').map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Description</label>
            <textarea required name="description" rows={4} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-pink-100 focus:border-pink-300 focus:outline-none transition-colors" placeholder="Tell us about your masterpiece..." />
          </div>

          {/* File Uploads */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {/* Image Upload */}
            <div className="relative group">
              <input 
                type="file" 
                name="image" 
                accept="image/*" 
                required
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setPreview(URL.createObjectURL(file));
                }}
              />
              <div className={`h-40 rounded-xl border-2 border-dashed flex flex-col items-center justify-center transition-all ${preview ? 'border-pink-500 bg-pink-50' : 'border-slate-300 bg-slate-50 group-hover:bg-slate-100'}`}>
                {preview ? (
                  <img src={preview} alt="Preview" className="h-full w-full object-cover rounded-xl opacity-50" />
                ) : (
                  <>
                    <ImageIcon className="text-slate-400 mb-2" />
                    <span className="text-xs font-bold text-slate-500">Upload Cover Image</span>
                  </>
                )}
                {preview && <span className="absolute text-pink-700 font-bold text-sm bg-white/80 px-3 py-1 rounded-full backdrop-blur-sm">Image Selected</span>}
              </div>
            </div>

            {/* PDF Upload */}
            <div className="relative group">
              <input 
                type="file" 
                name="pdf" 
                accept="application/pdf" 
                required
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setPdfName(file.name);
                }}
              />
              <div className={`h-40 rounded-xl border-2 border-dashed flex flex-col items-center justify-center transition-all ${pdfName ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 bg-slate-50 group-hover:bg-slate-100'}`}>
                 <FileText className={`mb-2 ${pdfName ? 'text-indigo-500' : 'text-slate-400'}`} />
                 <span className={`text-xs font-bold ${pdfName ? 'text-indigo-700' : 'text-slate-500'}`}>
                   {pdfName || "Upload PDF File"}
                 </span>
              </div>
            </div>
          </div>

          <button type="submit" className="w-full py-4 bg-slate-800 text-white rounded-xl font-bold text-lg hover:bg-pink-500 transition-all shadow-lg hover:shadow-pink-200 mt-6 flex items-center justify-center">
            <UploadCloud className="mr-2" />
            Publish Product
          </button>
        </form>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.HOME);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  // Replaced selectedProduct object state with selectedProductId to ensure reviews update correctly
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  // Derived state for the selected product
  const selectedProduct = products.find(p => p.id === selectedProductId) || null;

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleProductClick = (product: Product) => {
    setSelectedProductId(product.id);
    setView(AppView.PRODUCT);
    setIsAIOpen(false); // Close AI if recommended product clicked
  };

  const handleProductClickById = (id: string) => {
    const p = products.find(prod => prod.id === id);
    if (p) handleProductClick(p);
  };

  const handleAddReview = (productId: string, reviewData: { username: string; rating: number; comment: string }) => {
    const newReview: Review = {
      id: Date.now().toString(),
      ...reviewData,
      date: new Date().toLocaleDateString()
    };

    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          reviews: [newReview, ...(p.reviews || [])]
        };
      }
      return p;
    }));
  };

  const handleUploadSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const price = parseFloat(formData.get('price') as string);
    const category = formData.get('category') as any;
    const description = formData.get('description') as string;
    const imageFile = formData.get('image') as File;
    const pdfFile = formData.get('pdf') as File;

    if (!imageFile || !pdfFile || !name || !price) return;

    const newProduct: Product = {
      id: Date.now().toString(),
      name,
      price,
      category,
      description,
      tags: ['new', 'upload', category],
      isNew: true,
      image: URL.createObjectURL(imageFile),
      pdfUrl: URL.createObjectURL(pdfFile),
      reviews: []
    };

    setProducts(prev => [newProduct, ...prev]);
    setView(AppView.SHOP);
  };

  // ---------------------------------------------------------------------------
  // Views
  // ---------------------------------------------------------------------------

  const renderHome = () => (
    <>
      <MagazineSection 
        products={products} 
        onAddToCart={addToCart}
        onProductClick={handleProductClick}
        onGoToUpload={() => setView(AppView.UPLOAD)}
      />
      
      {/* Categories Strip (only show if there are products) */}
      {products.length > 0 && (
        <div className="bg-white py-12 border-y-2 border-dashed border-pink-200 mt-12 overflow-hidden whitespace-nowrap">
          <div className="inline-flex animate-marquee">
            {[...CATEGORIES, ...CATEGORIES, ...CATEGORIES].map((cat, i) => (
              <span key={i} className="text-4xl font-serif text-pink-200 font-bold mx-8 uppercase">
                {cat}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );

  const renderShop = () => {
    const filtered = activeCategory === 'All' 
      ? products 
      : products.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="font-serif text-4xl font-bold text-center mb-12 text-slate-800">The Shop</h2>
        
        {products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-pink-200">
             <p className="font-serif text-xl text-slate-400 mb-4">No products found.</p>
             <button 
               onClick={() => setView(AppView.UPLOAD)}
               className="text-pink-500 font-bold hover:underline"
             >
               Upload your first product
             </button>
          </div>
        ) : (
          <>
            {/* Filters */}
            <div className="flex justify-center space-x-2 mb-12 flex-wrap gap-y-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full font-sans font-medium transition-all ${
                    activeCategory === cat 
                      ? 'bg-slate-800 text-white shadow-lg' 
                      : 'bg-white text-slate-600 hover:bg-pink-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filtered.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                  onClick={handleProductClick}
                />
              ))}
            </div>
          </>
        )}
      </div>
    );
  };

  const renderProductDetail = () => {
    if (!selectedProduct) return null;
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <button 
          onClick={() => setView(AppView.SHOP)}
          className="flex items-center text-slate-500 hover:text-pink-500 mb-8 font-medium transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" /> Back to Shop
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 rounded-3xl shadow-xl border border-pink-100">
          <div className="aspect-square rounded-2xl overflow-hidden shadow-inner bg-slate-50">
            <img 
              src={selectedProduct.image} 
              alt={selectedProduct.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
             <div className="flex items-center space-x-3 mb-4">
               {selectedProduct.tags.map(tag => (
                 <span key={tag} className="px-3 py-1 bg-pink-50 text-pink-600 text-xs font-bold uppercase tracking-wide rounded-full">
                   #{tag}
                 </span>
               ))}
             </div>
             <h1 className="font-serif text-5xl font-bold text-slate-800 mb-4">{selectedProduct.name}</h1>
             <p className="text-3xl text-pink-500 font-bold font-serif mb-8">${selectedProduct.price.toFixed(2)}</p>
             <p className="text-slate-600 leading-loose mb-8 text-lg">{selectedProduct.description}</p>
             
             <div className="space-y-4">
                <button 
                  onClick={() => addToCart(selectedProduct)}
                  className="w-full py-5 bg-slate-800 text-white rounded-xl font-bold text-lg hover:bg-pink-500 transition-all shadow-lg hover:shadow-pink-200 transform hover:-translate-y-1"
                >
                  Add to Cart
                </button>
                {selectedProduct.pdfUrl && (
                  <div className="flex items-center justify-center p-4 bg-indigo-50 text-indigo-700 rounded-xl border border-indigo-100 text-sm font-medium">
                    <FileText size={16} className="mr-2" />
                    Includes PDF Download
                  </div>
                )}
             </div>

             <div className="mt-8 border-t border-dashed border-slate-200 pt-6">
                <p className="text-sm text-slate-400 text-center font-sans">
                  Instant Digital Download • Secure Checkout • Created with Love
                </p>
             </div>
          </div>
        </div>
        
        {/* Reviews Section */}
        <ReviewSection 
          reviews={selectedProduct.reviews || []} 
          onAddReview={(data) => handleAddReview(selectedProduct.id, data)} 
        />
      </div>
    );
  };

  const renderAbout = () => (
     <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="bg-white p-12 rounded-[3rem] shadow-paper border-2 border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300"></div>
          <h2 className="font-serif text-5xl font-bold text-slate-800 mb-8">My Story</h2>
          <p className="font-serif text-xl text-slate-600 leading-relaxed mb-8">
            Hi! I'm the creator behind Digital Darling Co. I started this shop as a tiny daydream on a rainy Tuesday. I believe organization shouldn't be boring, and that your digital space deserves as much decoration as your physical one.
          </p>
          <p className="font-sans text-slate-500">
            Every sticker, planner, and template here is handcrafted by me with pixels and passion. Thank you for supporting my small digital business!
          </p>
          <div className="mt-12 flex justify-center space-x-4">
            <div className="w-16 h-16 rounded-full bg-pink-100 border-2 border-white shadow-sm"></div>
            <div className="w-16 h-16 rounded-full bg-purple-100 border-2 border-white shadow-sm"></div>
            <div className="w-16 h-16 rounded-full bg-indigo-100 border-2 border-white shadow-sm"></div>
          </div>
        </div>
     </div>
  );

  return (
    <div className="min-h-screen bg-[#fff1f2] font-sans selection:bg-pink-200 selection:text-pink-900 pb-20">
      <Header 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
        setView={setView}
        toggleCart={() => setIsCartOpen(true)}
        toggleAI={() => setIsAIOpen(true)}
      />

      <main className="animate-fade-in">
        {view === AppView.HOME && renderHome()}
        {view === AppView.SHOP && renderShop()}
        {view === AppView.PRODUCT && renderProductDetail()}
        {view === AppView.ABOUT && renderAbout()}
        {view === AppView.UPLOAD && <UploadView onSubmit={handleUploadSubmit} />}
      </main>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart} 
        onRemove={removeFromCart} 
      />

      <AIStylist 
        isOpen={isAIOpen} 
        onClose={() => setIsAIOpen(false)} 
        onProductClick={handleProductClickById}
        products={products}
      />
    </div>
  );
};

export default App;