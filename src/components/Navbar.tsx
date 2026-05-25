"use client";

import Link from 'next/link';
import { ShoppingCart, User, Menu, LogOut } from 'lucide-react';
import { useCartStore } from './cart-store';
import { useAuthStore } from './auth-store';

export default function Navbar() {
  const count = useCartStore((state) => state.getCount());
  const { isAuthenticated, user, logout } = useAuthStore();

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-2xl font-bold text-teal-600 flex items-center gap-2">
          <span className="bg-teal-600 text-white p-1 rounded-md">AKT</span>
          <span className="text-gray-800">Care</span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-gray-600 font-medium">
          <Link href="/" className="hover:text-teal-600 transition-colors">Home</Link>
          <Link href="/products" className="hover:text-teal-600 transition-colors">Products</Link>
          <Link href="/about" className="hover:text-teal-600 transition-colors">About</Link>
          <Link href="/contact" className="hover:text-teal-600 transition-colors">Contact</Link>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Link href="/cart" className="p-2 relative text-gray-600 hover:text-teal-600 transition-colors">
          <ShoppingCart size={24} />
          {count > 0 && (
            <span className="absolute top-0 right-0 bg-teal-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {count}
            </span>
          )}
        </Link>

        {isAuthenticated ? (
          <div className="flex items-center gap-2">
            <Link href="/profile" className="p-2 text-gray-600 hover:text-teal-600 transition-colors" title={`Hi, ${user?.firstName || 'User'}`}>
              <User size={24} />
            </Link>
            <button
              onClick={logout}
              className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              title="Logout"
            >
              <LogOut size={24} />
            </button>
          </div>
        ) : (
          <Link href="/login" className="px-4 py-2 bg-teal-600 text-white text-sm font-bold rounded-lg hover:bg-teal-700 transition-all">
            Login / Sign In
          </Link>
        )}

        <button className="md:hidden p-2 text-gray-600">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
}
