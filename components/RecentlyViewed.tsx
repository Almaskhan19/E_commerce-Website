
import React from 'react';
import { Product } from '../types';

interface RecentlyViewedProps {
  products: Product[];
  onViewProduct: (product: Product) => void;
  onClear: () => void;
}

const RecentlyViewed: React.FC<RecentlyViewedProps> = ({ products, onViewProduct, onClear }) => {
  if (products.length === 0) return null;

  return (
    <section className="mt-16 pt-12 border-t border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-black text-gray-900 tracking-tight uppercase">Recently Viewed</h2>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Based on your recent browsing history</p>
        </div>
        <button 
          onClick={onClear}
          className="text-[10px] font-bold text-gray-400 hover:text-indigo-600 uppercase tracking-widest transition-colors"
        >
          Clear History
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 custom-scrollbar">
        {products.map((product) => (
          <div 
            key={product.id}
            onClick={() => onViewProduct(product)}
            className="flex-shrink-0 w-32 md:w-40 group cursor-pointer"
          >
            <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-3 border border-gray-50 group-hover:shadow-md transition-all">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <h3 className="text-xs font-bold text-gray-900 truncate group-hover:text-indigo-600 transition-colors">
              {product.name}
            </h3>
            <p className="text-[10px] font-black text-indigo-600 mt-0.5">
              ${product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentlyViewed;
