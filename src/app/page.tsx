"use client";

import Hero from "@/components/Hero";
import ProductList from "@/components/ProductList";
import { Product } from "@/components/products";
import { useCartStore } from "@/components/cart-store";
import Link from "next/link";

export default function Home() {
  const { addToCart, getCount } = useCartStore();
  const count = getCount();

  return (
    <main className="flex-1">
      <Hero />
      <ProductList onAddToCart={addToCart} />

      {/* Simple Toast for feedback when adding to cart */}
      {count > 0 && (
        <div className="fixed bottom-6 right-6 bg-teal-600 text-white px-6 py-3 rounded-2xl shadow-2xl animate-bounce flex items-center gap-3">
          <span className="font-bold">{count} items in cart</span>
          <Link href="/cart" className="underline font-semibold">View Cart</Link>
        </div>
      )}

      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-teal-400">AKT Care</h3>
            <p className="text-gray-400 leading-relaxed">
              Dedicated to providing the highest quality healthcare services and pharmacy products to the community.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Products</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: support@aktcare.com</li>
              <li>Phone: +1 (555) 000-0000</li>
              <li>Address: 123 Wellness Ave, Health City</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} AKT Care. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
