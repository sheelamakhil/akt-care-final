"use client";

import { Heart, Globe, Users, Award, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-4xl font-extrabold text-gray-900">About AKT Care</h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Dedicated to redefining the healthcare experience by bringing quality pharmacy
          products and expert care directly to your doorstep.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
          { icon: Heart, title: 'Patient First', desc: 'Our core priority is always the well-being and recovery of our patients.' },
          { icon: Globe, title: 'Wide Reach', desc: 'Delivering essential medicines to remote corners of the country swiftly.' },
          { icon: Users, title: 'Expert Staff', desc: 'Our team consists of certified pharmacists and healthcare professionals.' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center space-y-4">
            <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center mx-auto">
              <item.icon size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-teal-600 rounded-3xl p-10 text-white flex flex-col md:flex-row items-center gap-10 shadow-2xl shadow-teal-100">
        <div className="flex-1 space-y-4">
          <h2 className="text-3xl font-bold">Our Mission</h2>
          <p className="text-teal-50 leading-relaxed text-lg">
            We aim to democratize healthcare by ensuring that no individual is deprived of essential
            medicines due to accessibility or distance. Through technology and trust, we bridge
            the gap between the pharmacy and the home.
          </p>
          <div className="flex items-center gap-2 pt-4">
            <ShieldCheck className="text-white" />
            <span className="font-medium">Certified Pharmacy Standard</span>
          </div>
        </div>
        <div className="w-full md:w-1/3 grid grid-cols-2 gap-4">
          <div className="bg-white/20 p-4 rounded-2xl text-center backdrop-blur">
            <span className="block text-3xl font-black">10K+</span>
            <span className="text-xs font-medium opacity-80">Happy Clients</span>
          </div>
          <div className="bg-white/20 p-4 rounded-2xl text-center backdrop-blur">
            <span className="block text-3xl font-black">500+</span>
            <span className="text-xs font-medium opacity-80">Products</span>
          </div>
          <div className="bg-white/20 p-4 rounded-2xl text-center backdrop-blur">
            <span className="block text-3xl font-black">24/7</span>
            <span className="text-xs font-medium opacity-80">Support</span>
          </div>
          <div className="bg-white/20 p-4 rounded-2xl text-center backdrop-blur">
            <span className="block text-3xl font-black">99%</span>
            <span className="text-xs font-medium opacity-80">Satisifaction</span>
          </div>
        </div>
      </div>
    </div>
  );
}
