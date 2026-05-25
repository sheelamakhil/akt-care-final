import { Product } from './products';
import { Plus, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-100 p-4 transition-all duration-300 hover:shadow-xl hover:border-teal-100 hover:-translate-y-1">
      <div className="relative aspect-square mb-4 overflow-hidden rounded-xl bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-2 right-2 bg-teal-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
          {product.category}
        </span>
      </div >
      <div className="space-y-2">
        <h3 className="font-bold text-gray-800 group-hover:text-teal-600 transition-colors line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 h-10">
          {product.description}
        </p>
        <div className="flex items-center justify-between pt-4">
          <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
          <button
            onClick={() => onAddToCart(product)}
            className="p-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all flex items-center gap-1 text-sm font-medium"
          >
            <Plus size={16} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
