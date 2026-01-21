
import React from 'react';
import { Product } from '../types';

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  getAverageRating: (id: string, baseline: number) => number;
  comparisonIds: string[];
  onToggleCompare: (id: string) => void;
  isLoading?: boolean;
}

const SkeletonCard = () => (
  <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm animate-pulse flex flex-col">
    <div className="aspect-square bg-gray-200" />
    <div className="p-6 flex-1 flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <div className="h-6 bg-gray-200 rounded-md w-2/3" />
        <div className="h-6 bg-gray-200 rounded-md w-12" />
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-gray-100 rounded w-full" />
        <div className="h-3 bg-gray-100 rounded w-5/6" />
      </div>
      <div className="mt-auto flex items-center justify-between">
        <div className="h-8 bg-gray-200 rounded-lg w-20" />
        <div className="h-10 bg-gray-200 rounded-xl w-28" />
      </div>
    </div>
  </div>
);

const ProductList: React.FC<ProductListProps> = ({ 
  products, 
  onAddToCart, 
  onViewDetails, 
  getAverageRating,
  comparisonIds,
  onToggleCompare,
  isLoading = false
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-xl font-medium">No products found matching your criteria</p>
        <p className="text-sm">Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(product => {
        const avgRating = getAverageRating(product.id, product.rating);
        const isComparing = comparisonIds.includes(product.id);
        const isLowStock = product.inventory < 5 && product.inventory > 0;
        
        return (
          <div key={product.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col relative">
            {/* Compare Toggle */}
            <button 
              onClick={(e) => { e.stopPropagation(); onToggleCompare(product.id); }}
              className={`absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-1.5 shadow-lg ${
                isComparing 
                ? 'bg-indigo-600 text-white' 
                : 'bg-white/90 backdrop-blur text-gray-600 hover:bg-white'
              }`}
            >
              <div className={`w-3 h-3 border rounded-sm flex items-center justify-center transition-colors ${isComparing ? 'border-white bg-indigo-500' : 'border-gray-300 bg-white'}`}>
                {isComparing && <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>}
              </div>
              {isComparing ? 'Comparing' : 'Compare'}
            </button>

            <div 
              className="relative aspect-square overflow-hidden bg-gray-100 cursor-pointer"
              onClick={() => onViewDetails(product)}
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold shadow-sm">
                {product.category}
              </div>
              
              {product.inventory === 0 && (
                <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
                  <span className="bg-gray-900 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest">Out of Stock</span>
                </div>
              )}
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <div 
                className="flex justify-between items-start mb-2 cursor-pointer"
                onClick={() => onViewDetails(product)}
              >
                <h3 className="font-bold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors leading-tight">
                  {product.name}
                </h3>
                <div className="flex items-center text-yellow-500 text-sm font-semibold">
                  <svg className="w-4 h-4 mr-1 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  {avgRating}
                </div>
              </div>

              {/* Low Stock Badge - Refined & Contextual */}
              {isLowStock && (
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                  </span>
                  <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wide px-2 py-0.5 bg-amber-50 border border-amber-100 rounded-md">
                    Low Stock: {product.inventory} units left
                  </span>
                </div>
              )}

              <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                {product.description}
              </p>
              
              <div className="mt-auto flex items-center justify-between">
                <span className="text-2xl font-black text-gray-900">
                  ${product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
                <button 
                  onClick={() => onAddToCart(product)}
                  disabled={product.inventory === 0}
                  className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-indigo-600 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all transform active:scale-95"
                >
                  {product.inventory === 0 ? 'Disabled' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductList;
