
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  material: string;
  rating: number;
  image: string;
  inventory: number;
}

export interface Category {
  id: string;
  name: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  status: 'Approved' | 'Pending' | 'Flagged';
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: 'Pending' | 'Shipped' | 'Delivered';
  customerName: string;
}

export interface FilterState {
  category: string;
  brand: string;
  material: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  searchQuery: string;
}

export enum View {
  BROWSE = 'browse',
  ADMIN = 'admin',
  CHECKOUT = 'checkout',
  ORDERS = 'orders'
}
