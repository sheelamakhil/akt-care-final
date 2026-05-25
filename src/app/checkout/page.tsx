"use client";

import { useState } from "react";
import { useCartStore } from "@/components/cart-store";
import { CreditCard, Truck, Lock, CheckCircle2, Smartphone, Landmark } from "lucide-react";
import { useRouter } from "next/navigation";

type PaymentMethod = 'card' | 'upi' | 'netbanking';

export default function CheckoutPage() {
  const { cart, getTotalPrice, clearCart } = useCartStore();
  const total = getTotalPrice() * 1.05;
  const router = useRouter();

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
        <p className="text-gray-500 mt-2 mb-8">Please add some items to proceed to checkout.</p>
        <a href="/" className="px-8 py-3 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition-all">
          Back to Shop
        </a>
      </div>
    );
  }

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsProcessing(false);
    clearCart();
    router.push("/success");
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
        <Lock className="text-teal-600" size={28} /> Secure Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <form onSubmit={handlePayment} className="space-y-8">
            {/* Shipping Section */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
              <div className="flex items-center gap-2 text-xl font-bold text-gray-800">
                <Truck className="text-teal-600" size={24} /> Shipping Details
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Full Name</label>
                  <input required type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                  <input required type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-gray-700">Delivery Address</label>
                  <input required type="text" placeholder="Street, Apartment, City" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none" />
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
              <div className="flex items-center gap-2 text-xl font-bold text-gray-800">
                <CreditCard className="text-teal-600" size={24} /> Payment Method
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === 'card' ? 'border-teal-600 bg-teal-50' : 'border-gray-100 hover:border-gray-200'}`}
                >
                  <CreditCard size={24} className={paymentMethod === 'card' ? 'text-teal-600' : 'text-gray-400'} />
                  <span className={`text-sm font-bold ${paymentMethod === 'card' ? 'text-teal-700' : 'text-gray-500'}`}>Card</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === 'upi' ? 'border-teal-600 bg-teal-50' : 'border-gray-100 hover:border-gray-200'}`}
                >
                  <Smartphone size={24} className={paymentMethod === 'upi' ? 'text-teal-600' : 'text-gray-400'} />
                  <span className={`text-sm font-bold ${paymentMethod === 'upi' ? 'text-teal-700' : 'text-gray-500'}`}>UPI / QR</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === 'netbanking' ? 'border-teal-600 bg-teal-50' : 'border-gray-100 hover:border-gray-200'}`}
                >
                  <Landmark size={24} className={paymentMethod === 'netbanking' ? 'text-teal-600' : 'text-gray-400'} />
                  <span className={`text-sm font-bold ${paymentMethod === 'netbanking' ? 'text-teal-700' : 'text-gray-500'}`}>Net Banking</span>
                </button>
              </div>

              {/* Conditional Payment Fields */}
              <div className="pt-4 animate-in fade-in slide-in-from-top-2 duration-300">
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Card Number</label>
                      <input required type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Expiry Date</label>
                        <input required type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">CVV</label>
                        <input required type="text" placeholder="123" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none" />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">UPI ID (VPA)</label>
                      <input required type="text" placeholder="username@bank" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none" />
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300 flex flex-col items-center justify-center gap-2">
                      <div className="w-32 h-32 bg-white p-2 border rounded-lg shadow-sm">
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400 text-xs text-center">
                          QR Code <br /> Placeholder
                        </div>
                      </div>
                      <p className="text-xs text-gray-500">Scan the QR code using any UPI App</p>
                    </div>
                  </div>
                )}

                {paymentMethod === 'netbanking' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Select Your Bank</label>
                      <select required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none bg-white">
                        <option value="">Choose a bank...</option>
                        <option value="hdfc">HDFC Bank</option>
                        <option value="sbi">State Bank of India</option>
                        <option value="icici">ICICI Bank</option>
                        <option value="axis">Axis Bank</option>
                        <option value="others">Other Banks</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <button
              disabled={isProcessing}
              type="submit"
              className="w-full py-4 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition-all text-lg shadow-lg shadow-teal-100 flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing Payment...
                </>
              ) : (
                `Complete Purchase - $${total.toFixed(2)}`
              )}
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center gap-3">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover bg-gray-100" />
                    <div>
                      <p className="text-sm font-bold text-gray-800 line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-teal-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 pt-3">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
