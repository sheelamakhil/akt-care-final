"use client";

import { ShoppingCart, Search, Filter } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/components/cart-store";

const PRODUCTS = [
  {
    id: '1',
    name: 'Premium Multivitamin',
    description: 'Complete daily support for immunity and energy levels.',
    price: 29.99,
    category: 'Vitamins',
    image: 'https://images.unsplash.com/photo-1584017918249-247748618ed3?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '2',
    name: 'Omega-3 Fish Oil',
    description: 'High-concentration EPA/DHA for heart and brain health.',
    price: 19.99,
    category: 'Supplements',
    image: 'https://images.unsplash.com/photo-1616671275402-28C776689678?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '3',
    name: 'Digital Thermometer',
    description: 'Fast and accurate clinical-grade temperature reading.',
    price: 14.50,
    category: 'Devices',
    image: 'https://images.unsplash.com/photo-1584308666744-87376f6e917a?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '4',
    name: 'Blood Pressure Monitor',
    description: 'Upper arm automatic cuff for accurate home monitoring.',
    price: 45.00,
    category: 'Devices',
    image: 'https://images.unsplash.com/photo-1614947733422-b6bc8753e062?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '5',
    name: 'Hand Sanitizer (500ml)',
    description: 'Kills 99.9% of germs. Gentle on skin with aloe vera.',
    price: 8.99,
    category: 'Hygiene',
    image: 'https://images.unsplash.com/photo-1584622650342-58a39c773f71?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '6',
    name: 'Medical Grade Face Masks',
    description: 'Pack of 50 3-ply surgical masks for maximum protection.',
    price: 12.00,
    category: 'Hygiene',
    image: 'https://images.unsplash.com/photo-1584483310524-6f9667768937?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '7',
    name: 'Vitamin C 1000mg',
    description: 'Immune system boost with added bioflavonoids.',
    price: 15.99,
    category: 'Vitamins',
    image: 'https://images.unsplash.com/photo-1614850523296-d5478f2f2f92?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '8',
    name: 'First Aid Kit',
    description: 'Comprehensive emergency kit for home and travel.',
    price: 35.00,
    category: 'Emergency',
    image: 'https://images.unsplash.com/photo-1601898370767-627ae88bc8a1?q=80&w=500&auto=format&fit=crop',
  },
];

export default function ProductsPage() {
  const { addToCart, getCount } = useCartStore();
  const count = getCount();

  return (
    <div className="max-w-7xl mx-auto py-12 px-6">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">Our Pharmacy</h1>
          <p className="text-gray-500 mt-2">High-quality healthcare essentials delivered to your door.</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search products..."
              className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none w-64"
            />
          </div>
          <button className="p-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all">
            <Filter size={20} className="text-gray-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-xl transition-all duration-300">
            <div className="relative h-64 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-teal-600 shadow-sm">
                {product.category}
              </div>
            </div>
            <div className="p-6 space-y-3">
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-teal-600 transition-colors">{product.name}</h3>
              <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
              <div className="flex items-center justify-between pt-4">
                <span className="text-2xl font-extrabold text-gray-900">${product.price}</span>
                <button
                  onClick={() => addToCart(product)}
                  className="p-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-all shadow-lg shadow-teal-100"
                >
                  <ShoppingCart size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
