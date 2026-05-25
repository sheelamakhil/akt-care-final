"use client";

import { CheckCircle2, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-teal-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="relative bg-white p-6 rounded-full shadow-xl border-4 border-teal-50">
          <CheckCircle2 size={64} className="text-teal-600 animate-bounce" />
        </div>
      </div>

      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Payment Successful!</h1>
      <p className="text-lg text-gray-600 max-w-md mx-auto mb-10 leading-relaxed">
        Thank you for choosing <span className="font-bold text-teal-600">AKT Care</span>.
        Your health essentials are being prepared and will be delivered to your doorstep shortly.
      </p>

      <div className="bg-gray-50 border border-gray-100 p-6 rounded-2xl max-w-sm w-full space-y-3 text-left mb-10">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Order Number:</span>
          <span className="font-mono font-bold text-gray-800">#AKT-98234120</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Estimated Delivery:</span>
          <span className="font-bold text-gray-800">2-3 Business Days</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Payment Status:</span>
          <span className="text-teal-600 font-bold flex items-center gap-1">
            <CheckCircle2 size={14} /> Paid
          </span>
        </div>
      </div>

      <Link
        href="/"
        className="px-8 py-4 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition-all flex items-center gap-2 shadow-lg shadow-teal-100"
      >
        <ShoppingBag size={20} />
        Continue Shopping
      </Link>
    </div>
  );
}
