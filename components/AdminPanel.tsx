
import React, { useState } from 'react';
import { Product, Category, Order, Review } from '../types';
import { generateProductDescription } from '../services/gemini';

interface AdminPanelProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  categories: Category[];
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  orders: Order[];
  reviews: Review[];
  updateReviewStatus: (id: string, status: Review['status'] | 'Delete') => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ products, setProducts, categories, setCategories, orders, reviews, updateReviewStatus }) => {
  const [tab, setTab] = useState<'products' | 'categories' | 'orders' | 'reviews'>('products');
  const [isAdding, setIsAdding] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    brand: '',
    material: '',
    price: 0,
    category: categories[0]?.name || '',
    inventory: 10,
    rating: 5,
    image: 'https://picsum.photos/seed/new/600/600'
  });
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.category) return;
    const product: Product = {
      id: `p-${Date.now()}`,
      name: newProduct.name,
      brand: newProduct.brand || 'Generic',
      material: newProduct.material || 'Various',
      description: newProduct.description || 'Premium product.',
      price: Number(newProduct.price),
      category: newProduct.category,
      rating: Number(newProduct.rating),
      inventory: Number(newProduct.inventory),
      image: newProduct.image || 'https://picsum.photos/seed/default/600/600'
    };
    setProducts(prev => [product, ...prev]);
    setIsAdding(false);
    setNewProduct({ name: '', brand: '', material: '', price: 0, category: categories[0]?.name || '', inventory: 10, rating: 5 });
  };

  const handleGenerateDesc = async () => {
    if (!newProduct.name || !newProduct.category) return;
    setIsAiGenerating(true);
    const context = `${newProduct.name} by ${newProduct.brand || 'Unknown Brand'} made of ${newProduct.material || 'Premium Materials'}`;
    const desc = await generateProductDescription(context, newProduct.category);
    setNewProduct(prev => ({ ...prev, description: desc }));
    setIsAiGenerating(false);
  };

  const deleteProduct = (id: string) => {
    if (window.confirm('Delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
      <div className="border-b border-gray-100 px-8 py-6 flex flex-col lg:flex-row items-center justify-between bg-gray-50/50 gap-4">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight uppercase">Admin Dashboard</h2>
        <div className="flex flex-wrap gap-2 justify-center">
          {(['products', 'categories', 'orders', 'reviews'] as const).map(t => (
            <button 
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${tab === t ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50'}`}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="p-8">
        {tab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg">Product Inventory</h3>
              <button 
                onClick={() => setIsAdding(true)}
                className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-indigo-600 transition-colors"
              >
                + New Product
              </button>
            </div>

            {isAdding && (
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4 animate-in fade-in slide-in-from-top-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Name</label>
                    <input 
                      type="text" 
                      value={newProduct.name}
                      onChange={e => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Category</label>
                    <select 
                      value={newProduct.category}
                      onChange={e => setNewProduct(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Brand</label>
                    <input 
                      type="text" 
                      value={newProduct.brand}
                      onChange={e => setNewProduct(prev => ({ ...prev, brand: e.target.value }))}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Material</label>
                    <input 
                      type="text" 
                      value={newProduct.material}
                      onChange={e => setNewProduct(prev => ({ ...prev, material: e.target.value }))}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Description</label>
                    <button 
                      onClick={handleGenerateDesc}
                      disabled={isAiGenerating}
                      className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1"
                    >
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z"/></svg>
                      {isAiGenerating ? 'AI Generating...' : 'Auto-Generate with AI'}
                    </button>
                  </div>
                  <textarea 
                    value={newProduct.description}
                    onChange={e => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 h-20"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Price ($)</label>
                    <input type="number" value={newProduct.price} onChange={e => setNewProduct(prev => ({ ...prev, price: Number(e.target.value) }))} className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Stock</label>
                    <input type="number" value={newProduct.inventory} onChange={e => setNewProduct(prev => ({ ...prev, inventory: Number(e.target.value) }))} className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Rating</label>
                    <input type="number" step="0.1" value={newProduct.rating} onChange={e => setNewProduct(prev => ({ ...prev, rating: Number(e.target.value) }))} className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                </div>
                <div className="flex gap-4 pt-2">
                  <button onClick={handleAddProduct} className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all">Save Product</button>
                  <button onClick={() => setIsAdding(false)} className="px-6 py-3 border border-gray-200 rounded-xl font-bold text-gray-500 hover:bg-white transition-all">Cancel</button>
                </div>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 text-left">
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Product</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Brand</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Price</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Stock</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {products.map(p => (
                    <tr key={p.id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <img src={p.image} className="w-10 h-10 rounded-lg object-cover" />
                          <div>
                            <p className="font-bold text-gray-900 leading-none">{p.name}</p>
                            <p className="text-[10px] text-gray-400 mt-1">ID: {p.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="px-2 py-1 bg-gray-100 rounded-md text-[10px] font-bold text-gray-600 uppercase">{p.brand}</span>
                      </td>
                      <td className="px-4 py-4 font-semibold text-gray-900">${p.price.toFixed(2)}</td>
                      <td className="px-4 py-4 font-semibold">
                        <span className={`${p.inventory < 5 ? 'text-red-500' : 'text-gray-900'}`}>{p.inventory} units</span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button 
                          onClick={() => deleteProduct(p.id)}
                          className="text-gray-300 hover:text-red-500 transition-colors p-2 rounded-lg"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'categories' && (
          <div className="space-y-6">
            <h3 className="font-bold text-lg">Manage Categories</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {categories.map(c => (
                <div key={c.id} className="bg-gray-50 p-6 rounded-3xl border border-gray-100 flex flex-col items-center text-center group">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 font-bold text-xl mb-4 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    {c.name.charAt(0)}
                  </div>
                  <p className="font-bold text-gray-900">{c.name}</p>
                  <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">{products.filter(p => p.category === c.name).length} Items</p>
                </div>
              ))}
              <button className="bg-gray-50 p-6 rounded-3xl border border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:border-indigo-300 hover:text-indigo-400 transition-all">
                <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                <span className="font-bold text-xs uppercase tracking-widest">New Category</span>
              </button>
            </div>
          </div>
        )}

        {tab === 'orders' && (
          <div className="space-y-6">
            <h3 className="font-bold text-lg">Global Sales & Orders</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 text-left">
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Order ID</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Customer</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Date</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-20 text-center text-gray-400">No orders placed yet.</td>
                    </tr>
                  ) : orders.map(o => (
                    <tr key={o.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-4 py-4 font-bold text-gray-900">{o.id}</td>
                      <td className="px-4 py-4 text-gray-600">{o.customerName}</td>
                      <td className="px-4 py-4 text-gray-400 text-sm">{new Date(o.date).toLocaleDateString()}</td>
                      <td className="px-4 py-4 font-black text-gray-900">${o.total.toFixed(2)}</td>
                      <td className="px-4 py-4">
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-[10px] font-bold uppercase">{o.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'reviews' && (
          <div className="space-y-6">
            <h3 className="font-bold text-lg">Review Moderation Queue</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 text-left">
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">User</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Product</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Review</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Moderation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {reviews.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-20 text-center text-gray-400">No customer reviews available yet.</td>
                    </tr>
                  ) : reviews.map(r => (
                    <tr key={r.id} className="hover:bg-gray-50/50 transition-colors align-top">
                      <td className="px-4 py-4">
                        <span className={`px-2 py-1 rounded-md text-[8px] font-bold uppercase tracking-widest ${
                          r.status === 'Approved' ? 'bg-green-100 text-green-700' :
                          r.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-bold text-gray-900">{r.userName}</p>
                        <p className="text-[10px] text-gray-400">{new Date(r.date).toLocaleDateString()}</p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-xs text-indigo-600 font-semibold truncate max-w-[120px]">
                          {products.find(p => p.id === r.productId)?.name || 'Unknown Product'}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex text-yellow-500 mb-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <svg key={i} className={`w-2.5 h-2.5 fill-current ${i < r.rating ? '' : 'opacity-20'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                          ))}
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2 max-w-sm italic">"{r.comment}"</p>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex justify-end gap-1">
                          {r.status !== 'Approved' && (
                            <button onClick={() => updateReviewStatus(r.id, 'Approved')} className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Approve">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                            </button>
                          )}
                          {r.status !== 'Flagged' && (
                            <button onClick={() => updateReviewStatus(r.id, 'Flagged')} className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors" title="Flag">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                            </button>
                          )}
                          <button onClick={() => updateReviewStatus(r.id, 'Delete')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
