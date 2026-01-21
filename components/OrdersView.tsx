
import React from 'react';
import { Order } from '../types';

interface OrdersViewProps {
  orders: Order[];
}

const OrdersView: React.FC<OrdersViewProps> = ({ orders }) => {
  if (orders.length === 0) {
    return (
      <div className="w-full max-w-4xl mx-auto py-20 text-center space-y-4">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full text-gray-400 mb-4">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h2 className="text-2xl font-black text-gray-900">No Orders Found</h2>
        <p className="text-gray-500 max-w-md mx-auto">You haven't placed any orders yet. Once you complete a purchase, your order history will appear here.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-gray-200 pb-6">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Order History</h2>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Review your past purchases and delivery status</p>
        </div>
        <div className="bg-indigo-50 px-4 py-2 rounded-xl">
          <span className="text-indigo-600 text-sm font-bold">{orders.length} Total Orders</span>
        </div>
      </div>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="bg-gray-50/50 px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Order ID</p>
                  <p className="font-bold text-gray-900 text-sm">{order.id}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Placed On</p>
                  <p className="text-gray-900 text-sm">{new Date(order.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Status</p>
                  <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide ${
                    order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                    order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Total Amount</p>
                <p className="text-xl font-black text-indigo-600">${order.total.toFixed(2)}</p>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {order.items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 text-sm truncate">{item.name}</h4>
                      <p className="text-xs text-gray-500">{item.brand} • {item.material}</p>
                      <div className="flex justify-between mt-1">
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Qty: {item.quantity}</span>
                        <span className="text-xs font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50/30 px-6 py-3 flex items-center justify-between border-t border-gray-100">
              <p className="text-[10px] text-gray-400 font-medium italic">Ordered by: {order.customerName}</p>
              <button className="text-indigo-600 text-xs font-bold hover:underline">Track Delivery</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersView;
