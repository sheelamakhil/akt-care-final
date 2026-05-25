"use client";

import { useAuthStore } from "@/components/auth-store";
import { useRouter } from "next/navigation";
import { User, LogOut, Package, Settings, Bell, Shield } from "lucide-react";
import { useEffect } from "react";

export default function ProfilePage() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="flex flex-col md:flex-row gap-10">
        {/* Sidebar Profile Card */}
        <div className="w-full md:w-80 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center">
            <div className="w-24 h-24 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">
              {user.firstName[0]}{user.lastName[0]}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{user.firstName} {user.lastName}</h2>
            <p className="text-sm text-gray-500 mb-6">{user.email}</p>

            <div className="space-y-2 pt-6 border-t border-gray-100">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-all text-sm font-medium">
                <Package size={18} /> My Orders
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-all text-sm font-medium">
                <Settings size={18} /> Account Settings
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-all text-sm font-medium">
                <Bell size={18} /> Notifications
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-all text-sm font-medium">
                <Shield size={18} /> Privacy & Security
              </button>
            </div>
          </div>

          <button
            onClick={() => { logout(); router.push('/login'); }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-all"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">User Profile</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">First Name</label>
                <p className="text-lg font-medium text-gray-800">{user.firstName}</p>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Last Name</label>
                <p className="text-lg font-medium text-gray-800">{user.lastName}</p>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Email Address</label>
                <p className="text-lg font-medium text-gray-800">{user.email}</p>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Phone Number</label>
                <p className="text-lg font-medium text-gray-800">{user.phone}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Orders</h2>
            <div className="text-center py-12 text-gray-400">
              <Package size={48} className="mx-auto mb-4 opacity-20" />
              <p>You haven't placed any orders yet.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
