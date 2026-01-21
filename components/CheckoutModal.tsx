
import React, { useState } from 'react';

interface CheckoutModalProps {
  onClose: () => void;
  onConfirm: (name: string) => void;
  total: number;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ onClose, onConfirm, total }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePay = () => {
    if (!name) return;
    setIsProcessing(true);
    // Simulate payment processing time
    setTimeout(() => {
      onConfirm(name);
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-[2rem] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="bg-gray-900 p-8 text-white relative">
          <button onClick={onClose} className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-indigo-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>
            </div>
            <div>
              <h2 className="text-2xl font-black">Checkout</h2>
              <p className="text-white/40 text-sm">Secure Transaction Portal</p>
            </div>
          </div>
        </div>

        <div className="p-10">
          {isProcessing ? (
            <div className="text-center py-10 space-y-6">
              <div className="relative inline-block">
                <div className="w-20 h-20 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-8 h-8 text-indigo-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                </div>
              </div>
              <div>
                <p className="text-xl font-bold text-gray-900">Processing Payment...</p>
                <p className="text-gray-400 text-sm mt-1">Verifying credentials with financial gateway</p>
              </div>
            </div>
          ) : step === 1 ? (
            <div className="space-y-6">
              <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-indigo-600 font-bold uppercase tracking-widest text-[10px]">Total Due</span>
                  <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">USD</span>
                </div>
                <p className="text-4xl font-black text-indigo-900">${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                  <input 
                    autoFocus
                    type="text" 
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Card Details (Mock)</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      readOnly
                      value="4444 •••• •••• 1234"
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-400 select-none outline-none font-medium"
                    />
                    <div className="absolute right-5 top-4 flex gap-2">
                       <div className="w-8 h-5 bg-orange-400 rounded"></div>
                       <div className="w-8 h-5 bg-indigo-400 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  onClick={handlePay}
                  disabled={!name}
                  className="flex-1 bg-gray-900 text-white py-5 rounded-[1.25rem] font-black text-lg hover:bg-indigo-600 transition-all disabled:opacity-50 shadow-xl shadow-gray-200"
                >
                  Confirm & Pay
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
