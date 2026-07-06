import React, { useState } from 'react';
import { ProductInfo } from '../../types';
import { Star, ShoppingCart, ShoppingBag, Heart } from 'lucide-react';

interface ProductCardProps {
  product: ProductInfo;
  onAddToCart?: (product: ProductInfo) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
    if (onAddToCart) {
      onAddToCart(product);
    }
    setTimeout(() => setAdded(false), 2000);
  };

  const renderProductGraphic = (type: string) => {
    switch (type) {
      case 'headphones':
        return (
          <div className="w-full h-36 bg-violet-50 text-violet-600 flex items-center justify-center border-b border-slate-100">
            <svg className="w-16 h-16 animate-bounce-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 18v-6a9 9 0 0118 0v6M4 16h4v4H4v-4zm12 0h4v4h-4v-4z" />
            </svg>
          </div>
        );
      case 'keyboard':
        return (
          <div className="w-full h-36 bg-emerald-50 text-emerald-600 flex items-center justify-center border-b border-slate-100">
            <svg className="w-16 h-16 animate-bounce-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-8v8m-4-8v8m8-8v8M3 6h18a2 2 0 012 2v8a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2z" />
            </svg>
          </div>
        );
      case 'mouse':
        return (
          <div className="w-full h-36 bg-blue-50 text-blue-600 flex items-center justify-center border-b border-slate-100">
            <svg className="w-16 h-16 animate-bounce-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a6 6 0 00-6 6v6a6 6 0 0012 0V9a6 6 0 00-6-6zm0 0v6m-3 0h6" />
            </svg>
          </div>
        );
      default:
        return (
          <div className="w-full h-36 bg-slate-50 text-slate-400 flex items-center justify-center border-b border-slate-100">
            <ShoppingBag className="w-14 h-14" />
          </div>
        );
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-sm overflow-hidden my-2 max-w-sm w-full animate-fade-in relative group">
      {/* Favorite Button */}
      <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-slate-400 hover:text-rose-500 shadow-sm border border-slate-100 flex items-center justify-center transition z-10">
        <Heart className="w-4 h-4" />
      </button>

      {/* Graphic Product Illustration */}
      {renderProductGraphic(product.image)}

      {/* Body */}
      <div className="p-4 flex flex-col gap-2">
        <div className="flex justify-between items-start gap-2">
          <h4 className="text-sm font-bold text-slate-800 line-clamp-1">{product.name}</h4>
          <span className="text-sm font-extrabold text-slate-900">₹{product.price.toLocaleString('en-IN')}</span>
        </div>

        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Rating Row */}
        <div className="flex items-center gap-1 mt-1">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-current" />
            ))}
          </div>
          <span className="text-xs font-bold text-slate-600 ml-1">{product.rating}</span>
          <span className="text-[10px] text-slate-400">({product.reviews} reviews)</span>
        </div>
      </div>

      {/* Add To Cart */}
      <div className="px-4 pb-4 pt-1">
        <button 
          onClick={handleAddToCart}
          className={`w-full py-2 px-4 rounded-lg font-semibold text-xs flex items-center justify-center gap-2 border transition shadow-sm ${
            added 
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
              : 'bg-slate-900 hover:bg-slate-800 text-white border-transparent'
          }`}
        >
          {added ? (
            <>
              <CheckIcon className="w-4 h-4 animate-scale" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
