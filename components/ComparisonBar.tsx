
import React from 'react';
import { Product } from '../types';

interface ComparisonBarProps {
  selectedProducts: Product[];
  onRemove: (id: string) => void;
  onCompare: () => void;
  onClear: () => void;
}

const ComparisonBar: React.FC<ComparisonBarProps> = ({ selectedProducts, onRemove, onCompare, onClear }) => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[45] w-full max-w-2xl px-4 animate-in slide-in-from-bottom-8">
      <div className="bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-3xl p-4 shadow-2xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 overflow-x-auto custom-scrollbar pb-1 px-1">
          {selectedProducts.map(p => (
            <div key={p.id} className="relative group flex-shrink-0">
              <img src={p.image} className="w-12 h-12 rounded-xl object-cover border border-white/20" alt={p.name} />
              <button 
                onClick={() => onRemove(p.id)}
                className="absolute -top-1 -right-1 bg-red-500 text-white w-4 h-4 rounded-full flex items-center justify-center hover:bg-red-600 shadow-lg"
              >
                <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
          ))}
          {selectedProducts.length < 4 && (
            <div className="w-12 h-12 rounded-xl border-2 border-dashed border-white/20 flex items-center justify-center text-white/20 flex-shrink-0">
              <span className="text-[10px] font-bold">{selectedProducts.length}/4</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button 
            onClick={onClear}
            className="text-white/40 hover:text-white text-[10px] font-bold uppercase tracking-widest px-3 transition-colors"
          >
            Clear All
          </button>
          <button 
            onClick={onCompare}
            disabled={selectedProducts.length < 2}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-white/10 disabled:text-white/20 text-white px-6 py-2.5 rounded-2xl font-black text-sm transition-all transform active:scale-95 shadow-lg shadow-indigo-500/20"
          >
            Compare Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComparisonBar;
