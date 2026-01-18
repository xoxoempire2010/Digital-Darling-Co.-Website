import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Loader } from 'lucide-react';
import { getStylistRecommendation } from '../services/geminiService';
import { AIRecommendation, Product } from '../types';

interface AIStylistProps {
  isOpen: boolean;
  onClose: () => void;
  onProductClick: (id: string) => void;
  products: Product[];
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  recommendedIds?: string[];
}

export const AIStylist: React.FC<AIStylistProps> = ({ isOpen, onClose, onProductClick, products }) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi there, darling! ✨ I'm your personal digital stylist. Tell me what you're working on or what vibe you're feeling today!"
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    const userMsg = query;
    setQuery('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const result: AIRecommendation = await getStylistRecommendation(userMsg, products);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: result.message,
        recommendedIds: result.productIds
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Oops! I tripped over a virtual wire. Try again?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 p-4 flex justify-between items-center border-b border-white">
          <div className="flex items-center space-x-2">
            <div className="bg-white p-2 rounded-full">
              <Sparkles size={20} className="text-purple-500" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-slate-800">Darling AI</h2>
              <p className="text-xs text-slate-500 font-sans">Your creative companion</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/50 rounded-full transition-colors">
            <X size={20} className="text-slate-600" />
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`
                  max-w-[85%] p-4 rounded-2xl text-sm font-sans leading-relaxed shadow-sm
                  ${msg.role === 'user' 
                    ? 'bg-slate-800 text-white rounded-br-none' 
                    : 'bg-white text-slate-700 border border-purple-100 rounded-bl-none'}
                `}
              >
                <p>{msg.content}</p>
                {msg.recommendedIds && msg.recommendedIds.length > 0 && (
                  <div className="mt-3 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-purple-400">Recommended For You:</p>
                    <div className="flex flex-wrap gap-2">
                      {msg.recommendedIds.map(id => (
                        <button 
                          key={id}
                          onClick={() => onProductClick(id)}
                          className="bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs px-3 py-2 rounded-lg transition-colors border border-purple-200 flex items-center"
                        >
                          View Product <span className="ml-1">→</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-sm flex items-center space-x-2">
                <Loader className="animate-spin text-purple-400" size={16} />
                <span className="text-xs text-slate-400 italic">Thinking up something cute...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-slate-100">
          <div className="relative">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="I need something for a spring brunch..."
              className="w-full pl-4 pr-12 py-3 bg-slate-50 border-2 border-slate-100 rounded-full focus:outline-none focus:border-purple-300 focus:bg-white transition-all text-sm"
            />
            <button 
              type="submit" 
              disabled={isLoading || !query.trim()}
              className="absolute right-2 top-2 p-2 bg-slate-800 text-white rounded-full disabled:bg-slate-300 hover:bg-purple-600 transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};