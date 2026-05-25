import { ArrowRight, HeartPulse } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-teal-50 to-white py-20 px-6 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-700 text-sm font-medium">
            <HeartPulse size={16} />
            <span>Your Health, Our Priority</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Care and Wellness <br />
            <span className="text-teal-600">at Your Doorstep</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Get high-quality medicines and healthcare products delivered to your home.
            Trusted by thousands for fast, reliable, and affordable pharmacy services.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <Link
              href="/products"
              className="px-8 py-4 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition-all flex items-center gap-2 shadow-lg shadow-teal-200"
            >
              Shop Now
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border border-gray-200 hover:bg-gray-50 transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>
        <div className="flex-1 relative w-full max-w-lg">
          <div className="aspect-square bg-teal-200 rounded-3xl overflow-hidden relative shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
             <div className="absolute inset-0 bg-teal-600/10 flex items-center justify-center text-teal-600 font-bold text-xl uppercase tracking-widest">
               Healthcare Image
             </div>
             {/* In a real app, replace with <Image src="..." /> */}
             <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400 text-center p-8">
                <p>Healthcare Visual <br /> ( Placeholder )</p>
             </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-teal-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        </div>
      </div>
    </section>
  );
}
