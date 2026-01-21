
import React, { useState } from 'react';
import { Product, Review } from '../types';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  reviews: Review[];
  onAddReview: (productId: string, userName: string, rating: number, comment: string) => void;
  onAddToCart: () => void;
  hasPurchased: boolean;
}

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose, reviews, onAddReview, onAddToCart, hasPurchased }) => {
  const [userName, setUserName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isFormVisible, setIsFormVisible] = useState(false);

  const approvedReviews = reviews.filter(r => r.status === 'Approved');
  const avgRating = approvedReviews.length > 0 
    ? (approvedReviews.reduce((a, b) => a + b.rating, 0) / approvedReviews.length).toFixed(1)
    : product.rating;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !comment) return;
    onAddReview(product.id, userName, rating, comment);
    setIsFormVisible(false);
    setUserName('');
    setComment('');
    setRating(5);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60] flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] w-full max-w-5xl my-auto overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200 flex flex-col md:flex-row max-h-[90vh]">
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 z-10 p-2 bg-white/80 backdrop-blur rounded-full text-gray-500 hover:text-gray-900 transition-colors shadow-lg"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>

        {/* Left: Product Media */}
        <div className="w-full md:w-1/2 bg-gray-100 flex items-center justify-center relative">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute bottom-8 left-8 bg-black/10 backdrop-blur-md px-6 py-3 rounded-2xl text-white border border-white/20">
            <span className="text-[10px] font-bold uppercase tracking-widest block opacity-60 mb-1">Price</span>
            <span className="text-3xl font-black">${product.price.toLocaleString()}</span>
          </div>
        </div>

        {/* Right: Content */}
        <div className="w-full md:w-1/2 overflow-y-auto p-8 md:p-12 space-y-10 custom-scrollbar">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-bold uppercase tracking-widest">{product.category}</span>
              <div className="flex items-center text-yellow-500 text-sm font-bold">
                <svg className="w-4 h-4 fill-current mr-1" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                {avgRating} ({approvedReviews.length} Reviews)
              </div>
            </div>
            <h1 className="text-4xl font-black text-gray-900 leading-tight mb-4 tracking-tight">{product.name}</h1>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">{product.description}</p>
            
            <button 
              onClick={onAddToCart}
              disabled={product.inventory === 0}
              className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-xl hover:bg-indigo-700 transition-all transform active:scale-[0.98] shadow-2xl shadow-indigo-200 mb-4"
            >
              {product.inventory === 0 ? 'Out of Stock' : 'Add to Shopping Cart'}
            </button>
            <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Available Stock: {product.inventory} Units
            </p>
          </div>

          <div className="border-t border-gray-100 pt-10">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black text-gray-900">Customer Feedback</h2>
              <button 
                onClick={() => setIsFormVisible(!isFormVisible)}
                className="text-indigo-600 text-sm font-bold hover:underline"
              >
                {isFormVisible ? 'Cancel' : 'Write a Review'}
              </button>
            </div>

            {isFormVisible && (
              <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-3xl border border-gray-100 space-y-4 mb-10 animate-in slide-in-from-top-2">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Your Name</label>
                    <input 
                      type="text" 
                      value={userName}
                      onChange={e => setUserName(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 font-medium" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Rating</label>
                    <div className="flex h-12 items-center gap-1">
                      {[1,2,3,4,5].map(s => (
                        <button 
                          key={s} 
                          type="button" 
                          onClick={() => setRating(s)}
                          className={`p-1 transition-all ${rating >= s ? 'text-yellow-500' : 'text-gray-300'}`}
                        >
                          <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Comments</label>
                  <textarea 
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 h-24 font-medium"
                  />
                </div>
                <button type="submit" className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-indigo-600 transition-all">Submit Review</button>
              </form>
            )}

            <div className="space-y-8">
              {approvedReviews.length === 0 ? (
                <p className="text-gray-400 italic text-center py-10">No reviews yet. Be the first to share your experience!</p>
              ) : (
                approvedReviews.map(review => (
                  <div key={review.id} className="group border-b border-gray-50 pb-8 last:border-0">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                          {review.userName.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-gray-900">{review.userName}</span>
                            {hasPurchased && <span className="bg-green-100 text-green-700 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-widest">Verified Buyer</span>}
                          </div>
                          <span className="text-[10px] text-gray-400 font-medium">{new Date(review.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                      </div>
                      <div className="flex text-yellow-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <svg key={i} className={`w-3.5 h-3.5 fill-current ${i < review.rating ? '' : 'opacity-20'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed pl-[3.25rem]">{review.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
