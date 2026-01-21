
import React from 'react';
import { Product } from '../types';

interface ComparisonModalProps {
  products: Product[];
  onClose: () => void;
  onAddToCart: (p: Product) => void;
  getAverageRating: (id: string, baseline: number) => number;
}

const ComparisonModal: React.FC<ComparisonModalProps> = ({ products, onClose, onAddToCart, getAverageRating }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-7xl max-h-[90vh] overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200 flex flex-col">
        <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Product Comparison</h2>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Analyzing {products.length} Items Side-by-Side</p>
          </div>
          <button onClick={onClose} className="p-3 bg-white hover:bg-gray-100 rounded-full transition-colors shadow-sm">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div className="flex-1 overflow-auto p-8">
          <table className="w-full border-separate border-spacing-x-4">
            <thead>
              <tr className="align-top">
                <th className="w-48 text-left py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Specifications</th>
                {products.map(p => (
                  <th key={p.id} className="min-w-[200px] pb-8 text-left">
                    <div className="space-y-4">
                      <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden shadow-inner">
                        <img src={p.image} className="w-full h-full object-cover" alt={p.name} />
                      </div>
                      <h3 className="font-bold text-lg text-gray-900 leading-tight">{p.name}</h3>
                      <button 
                        onClick={() => onAddToCart(p)}
                        disabled={p.inventory === 0}
                        className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all disabled:opacity-30"
                      >
                        {p.inventory === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-6 font-bold text-gray-400 text-xs uppercase tracking-widest">Price</td>
                {products.map(p => (
                  <td key={p.id} className="py-6 text-2xl font-black text-gray-900">${p.price.toLocaleString()}</td>
                ))}
              </tr>
              <tr>
                <td className="py-6 font-bold text-gray-400 text-xs uppercase tracking-widest">Category</td>
                {products.map(p => (
                  <td key={p.id} className="py-6">
                    <span className="px-3 py-1 bg-gray-100 rounded-lg text-[10px] font-bold text-gray-600 uppercase tracking-widest">
                      {p.category}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-6 font-bold text-gray-400 text-xs uppercase tracking-widest">Average Rating</td>
                {products.map(p => (
                  <td key={p.id} className="py-6">
                    <div className="flex items-center gap-2">
                      <div className="flex text-yellow-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <svg key={i} className={`w-3.5 h-3.5 fill-current ${i < Math.round(getAverageRating(p.id, p.rating)) ? '' : 'opacity-20'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                        ))}
                      </div>
                      <span className="text-sm font-bold text-gray-900">{getAverageRating(p.id, p.rating)}</span>
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-6 font-bold text-gray-400 text-xs uppercase tracking-widest">Availability</td>
                {products.map(p => (
                  <td key={p.id} className="py-6">
                    <span className={`font-bold text-sm ${p.inventory > 5 ? 'text-green-600' : p.inventory > 0 ? 'text-orange-500' : 'text-red-500'}`}>
                      {p.inventory > 0 ? `${p.inventory} in stock` : 'Out of Stock'}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-6 font-bold text-gray-400 text-xs uppercase tracking-widest">Description</td>
                {products.map(p => (
                  <td key={p.id} className="py-6 text-gray-500 text-xs leading-relaxed max-w-[200px]">
                    {p.description}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <div className="p-8 border-t border-gray-100 bg-gray-50 flex justify-center">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Specifications sourced from Lumina Luxe Premium Inventory System</p>
        </div>
      </div>
    </div>
  );
};

export default ComparisonModal;
