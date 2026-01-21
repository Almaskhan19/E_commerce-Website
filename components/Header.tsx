
import React from 'react';
import { View } from '../types';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onSwitchView: (view: View) => void;
  currentView: View;
  onSearch: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart, onSwitchView, currentView, onSearch }) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onSwitchView(View.BROWSE)}
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-indigo-700 transition-colors">
            L
          </div>
          <span className="hidden md:block font-bold text-xl tracking-tight">LUMINA LUXE</span>
        </div>

        <div className="flex-1 max-w-2xl relative">
          <input 
            type="text"
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-sm"
            onChange={(e) => onSearch(e.target.value)}
          />
          <svg className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <nav className="flex items-center gap-2 md:gap-4">
          <button 
            onClick={() => onSwitchView(View.BROWSE)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${currentView === View.BROWSE ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'}`}
          >
            Shop
          </button>
          <button 
            onClick={() => onSwitchView(View.ORDERS)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${currentView === View.ORDERS ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'}`}
          >
            My Orders
          </button>
          <button 
            onClick={() => onSwitchView(View.ADMIN)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${currentView === View.ADMIN ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'}`}
          >
            Admin
          </button>
          
          <button 
            onClick={onOpenCart}
            className="relative p-2 text-gray-600 hover:text-indigo-600 hover:bg-gray-50 rounded-full transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
