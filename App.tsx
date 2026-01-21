
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Product, Category, CartItem, Order, FilterState, View, Review } from './types';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from './constants';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProductList from './components/ProductList';
import CartDrawer from './components/CartDrawer';
import AdminPanel from './components/AdminPanel';
import CheckoutModal from './components/CheckoutModal';
import ProductDetailModal from './components/ProductDetailModal';
import ComparisonBar from './components/ComparisonBar';
import ComparisonModal from './components/ComparisonModal';
import OrdersView from './components/OrdersView';
import RecentlyViewed from './components/RecentlyViewed';

const App: React.FC = () => {
  // Persistence logic
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('reviews');
    return saved ? JSON.parse(saved) : [];
  });

  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('recentlyViewed');
    return saved ? JSON.parse(saved) : [];
  });

  const [view, setView] = useState<View>(View.BROWSE);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Loading States
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isAiProcessing, setIsAiProcessing] = useState(false);

  // Comparison State
  const [comparisonIds, setComparisonIds] = useState<string[]>([]);
  const [isComparisonModalOpen, setIsComparisonModalOpen] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    category: 'All',
    brand: 'All',
    material: 'All',
    minPrice: 0,
    maxPrice: 5000,
    minRating: 0,
    searchQuery: ''
  });

  // Simulated Hydration/Fetching Delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Save to localStorage on change
  useEffect(() => localStorage.setItem('products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('categories', JSON.stringify(categories)), [categories]);
  useEffect(() => localStorage.setItem('cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('orders', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('reviews', JSON.stringify(reviews)), [reviews]);
  useEffect(() => localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewedIds)), [recentlyViewedIds]);

  // Derived State: Calculate dynamic average ratings
  const getAverageRating = useCallback((productId: string, baseline: number) => {
    const prodReviews = reviews.filter(r => r.productId === productId && r.status === 'Approved');
    if (prodReviews.length === 0) return baseline;
    const sum = prodReviews.reduce((acc, r) => acc + r.rating, 0);
    return parseFloat((sum / prodReviews.length).toFixed(1));
  }, [reviews]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const avgRating = getAverageRating(p.id, p.rating);
      const matchCategory = filters.category === 'All' || p.category === filters.category;
      const matchBrand = filters.brand === 'All' || p.brand === filters.brand;
      const matchMaterial = filters.material === 'All' || p.material === filters.material;
      const matchPrice = p.price >= filters.minPrice && p.price <= filters.maxPrice;
      const matchRating = avgRating >= filters.minRating;
      const matchSearch = p.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(filters.searchQuery.toLowerCase());
      
      return matchCategory && matchBrand && matchMaterial && matchPrice && matchRating && matchSearch;
    });
  }, [products, filters, getAverageRating]);

  // Actions
  const handleViewProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
    setRecentlyViewedIds(prev => {
      const filtered = prev.filter(id => id !== product.id);
      return [product.id, ...filtered].slice(0, 10);
    });
  }, []);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  }, []);

  const updateCartQuantity = useCallback((productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  }, []);

  const placeOrder = useCallback((customerName: string) => {
    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      items: [...cart],
      total,
      date: new Date().toISOString(),
      status: 'Pending',
      customerName
    };

    setProducts(prev => prev.map(p => {
      const cartItem = cart.find(ci => ci.id === p.id);
      if (cartItem) {
        return { ...p, inventory: Math.max(0, p.inventory - cartItem.quantity) };
      }
      return p;
    }));

    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setIsCheckoutOpen(false);
    setView(View.ORDERS); // Switch to orders view after placement
    alert('Order placed successfully! Transaction completed.');
  }, [cart]);

  const addReview = useCallback((productId: string, userName: string, rating: number, comment: string) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId,
      userName,
      rating,
      comment,
      date: new Date().toISOString(),
      status: 'Pending'
    };
    setReviews(prev => [newReview, ...prev]);
    alert('Thank you! Your review has been submitted for moderation.');
  }, []);

  const updateReviewStatus = useCallback((reviewId: string, status: Review['status'] | 'Delete') => {
    if (status === 'Delete') {
      setReviews(prev => prev.filter(r => r.id !== reviewId));
    } else {
      setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, status } : r));
    }
  }, []);

  const toggleComparison = useCallback((productId: string) => {
    setComparisonIds(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      }
      if (prev.length >= 4) {
        alert("You can compare up to 4 products at a time.");
        return prev;
      }
      return [...prev, productId];
    });
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    setRecentlyViewedIds([]);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onSwitchView={setView}
        currentView={view}
        onSearch={(q) => setFilters(f => ({ ...f, searchQuery: q }))}
      />

      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        {view === View.BROWSE && (
          <>
            <Sidebar 
              filters={filters} 
              setFilters={setFilters} 
              categories={categories}
              products={products}
              onAiLoadingChange={setIsAiProcessing}
            />
            <div className="flex-1 relative">
              <ProductList 
                products={filteredProducts} 
                onAddToCart={addToCart} 
                onViewDetails={handleViewProduct}
                getAverageRating={getAverageRating}
                comparisonIds={comparisonIds}
                onToggleCompare={toggleComparison}
                isLoading={isInitialLoading || isAiProcessing}
              />
              
              {!isInitialLoading && !isAiProcessing && (
                <RecentlyViewed 
                  products={products.filter(p => recentlyViewedIds.includes(p.id))}
                  onViewProduct={handleViewProduct}
                  onClear={clearRecentlyViewed}
                />
              )}
            </div>
          </>
        )}

        {view === View.ADMIN && (
          <AdminPanel 
            products={products}
            setProducts={setProducts}
            categories={categories}
            setCategories={setCategories}
            orders={orders}
            reviews={reviews}
            updateReviewStatus={updateReviewStatus}
          />
        )}

        {view === View.ORDERS && (
          <OrdersView orders={orders} />
        )}
      </main>

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemove={removeFromCart}
        onUpdateQty={updateCartQuantity}
        onCheckout={() => setIsCheckoutOpen(true)}
      />

      {isCheckoutOpen && (
        <CheckoutModal 
          onClose={() => setIsCheckoutOpen(false)}
          onConfirm={placeOrder}
          total={cart.reduce((acc, item) => acc + (item.price * item.quantity), 0)}
        />
      )}

      {selectedProduct && (
        <ProductDetailModal 
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          reviews={reviews.filter(r => r.productId === selectedProduct.id)}
          onAddReview={addReview}
          onAddToCart={() => {
            addToCart(selectedProduct);
            setSelectedProduct(null);
          }}
          hasPurchased={orders.some(o => o.items.some(i => i.id === selectedProduct.id))}
        />
      )}

      {comparisonIds.length > 0 && view === View.BROWSE && (
        <ComparisonBar 
          selectedProducts={products.filter(p => comparisonIds.includes(p.id))}
          onRemove={toggleComparison}
          onCompare={() => setIsComparisonModalOpen(true)}
          onClear={() => setComparisonIds([])}
        />
      )}

      {isComparisonModalOpen && (
        <ComparisonModal 
          products={products.filter(p => comparisonIds.includes(p.id))}
          onClose={() => setIsComparisonModalOpen(false)}
          onAddToCart={addToCart}
          getAverageRating={getAverageRating}
        />
      )}

      <footer className="bg-white border-t border-gray-200 py-8 text-center text-gray-500 text-sm mt-12">
        <p>&copy; 2024 Lumina Luxe E-Commerce. All rights reserved.</p>
        <p className="mt-2 text-xs">AI-Enhanced Product Discovery & Quality Review Moderation.</p>
      </footer>
    </div>
  );
};

export default App;
