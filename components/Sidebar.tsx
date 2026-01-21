
import React, { useState, useMemo } from 'react';
import { FilterState, Category, Product } from '../types';
import { getAIRecommendations } from '../services/gemini';

interface SidebarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  categories: Category[];
  products: Product[];
  onAiLoadingChange?: (loading: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ filters, setFilters, categories, products, onAiLoadingChange }) => {
  const [aiQuery, setAiQuery] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const brands = useMemo(() => {
    const b = new Set(products.map(p => p.brand).filter(Boolean));
    return Array.from(b).sort();
  }, [products]);

  const materials = useMemo(() => {
    const m = new Set(products.map(p => p.material).filter(Boolean));
    return Array.from(m).sort();
  }, [products]);

  const handleAiRecommend = async () => {
    if (!aiQuery) return;
    setIsAiLoading(true);
    onAiLoadingChange?.(true);
    
    try {
      const recommendedIds = await getAIRecommendations(aiQuery, products);
      if (recommendedIds.length > 0) {
        const matchedNames = products.filter(p => recommendedIds.includes(p.id)).map(p => p.name).join(' ');
        setFilters(prev => ({ ...prev, searchQuery: matchedNames }));
      }
    } finally {
      setIsAiLoading(false);
      onAiLoadingChange?.(false);
    }
  };

  return (
    <aside className="w-full md:w-64 space-y-8">
      {/* AI Assistant Section */}
      <div className={`bg-indigo-900 rounded-xl p-5 text-white shadow-lg overflow-hidden relative transition-all duration-500 ${isAiLoading ? 'ring-4 ring-indigo-400/30' : ''}`}>
        <div className="relative z-10">
          <h3 className="font-bold mb-2 flex items-center gap-2">
            <svg className={`w-5 h-5 text-indigo-300 ${isAiLoading ? 'animate-spin' : ''}`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z"/></svg>
            AI Assistant
          </h3>
          <p className="text-xs text-indigo-200 mb-4 italic">"I'm looking for something premium for my home office..."</p>
          <div className="space-y-2">
            <div className="relative">
              <input 
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="Tell me what you need..."
                disabled={isAiLoading}
                className={`w-full px-3 py-2 bg-indigo-800/50 border border-indigo-700 rounded-md text-sm placeholder:text-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400 disabled:opacity-50 transition-all ${isAiLoading ? 'pl-8' : ''}`}
              />
              {isAiLoading && (
                <div className="absolute left-2.5 top-2.5">
                  <div className="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                </div>
              )}
            </div>
            <button 
              onClick={handleAiRecommend}
              disabled={isAiLoading}
              className="w-full bg-white text-indigo-900 py-2 rounded-md text-sm font-semibold hover:bg-indigo-50 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isAiLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-indigo-900/20 border-t-indigo-900 rounded-full animate-spin" />
                  <span className="animate-pulse">Thinking...</span>
                </>
              ) : (
                'Search with AI'
              )}
            </button>
          </div>
        </div>
        <div className={`absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full -mr-10 -mt-10 blur-xl transition-opacity duration-1000 ${isAiLoading ? 'opacity-100 animate-pulse' : 'opacity-0'}`}></div>
      </div>

      {/* Standard Filters */}
      <div className="space-y-6">
        <div>
          <h4 className="font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">Category</h4>
          <div className="space-y-2">
            <button 
              onClick={() => setFilters(f => ({ ...f, category: 'All' }))}
              className={`block w-full text-left px-2 py-1.5 rounded-md text-sm transition-all ${filters.category === 'All' ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              All Products
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setFilters(f => ({ ...f, category: cat.name }))}
                className={`block w-full text-left px-2 py-1.5 rounded-md text-sm transition-all ${filters.category === cat.name ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {brands.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">Brand</h4>
            <div className="space-y-2">
              <button 
                onClick={() => setFilters(f => ({ ...f, brand: 'All' }))}
                className={`block w-full text-left px-2 py-1.5 rounded-md text-sm transition-all ${filters.brand === 'All' ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                All Brands
              </button>
              {brands.map(brand => (
                <button 
                  key={brand}
                  onClick={() => setFilters(f => ({ ...f, brand }))}
                  className={`block w-full text-left px-2 py-1.5 rounded-md text-sm transition-all ${filters.brand === brand ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        )}

        {materials.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">Material</h4>
            <div className="space-y-2">
              <button 
                onClick={() => setFilters(f => ({ ...f, material: 'All' }))}
                className={`block w-full text-left px-2 py-1.5 rounded-md text-sm transition-all ${filters.material === 'All' ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                All Materials
              </button>
              {materials.map(mat => (
                <button 
                  key={mat}
                  onClick={() => setFilters(f => ({ ...f, material: mat }))}
                  className={`block w-full text-left px-2 py-1.5 rounded-md text-sm transition-all ${filters.material === mat ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  {mat}
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <h4 className="font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">Price Range</h4>
          <div className="px-2">
            <input 
              type="range" 
              min="0" 
              max="5000" 
              step="50"
              value={filters.maxPrice}
              onChange={(e) => setFilters(f => ({ ...f, maxPrice: Number(e.target.value) }))}
              className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
              <span>$0</span>
              <span className="text-indigo-600">Up to ${filters.maxPrice}</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">Min Rating</h4>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                onClick={() => setFilters(f => ({ ...f, minRating: star }))}
                className={`p-1.5 rounded-md transition-all ${filters.minRating >= star ? 'text-yellow-500' : 'text-gray-300'}`}
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
