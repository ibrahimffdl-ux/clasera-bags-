/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react';
import { Product } from '../types.ts';
import { useStore } from '../context/StoreContext.tsx';
import { formatINR } from '../lib/storage.ts';
import { getProductImage } from '../data/images.ts';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isInWishlist, setQuickViewProduct, addToCart } = useStore();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const isSaved = isInWishlist(product.id);

  return (
    <div className="group relative bg-[#FAF8F5] rounded-2xl border border-[#C8A96A]/35 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:border-[#C8A96A] hover:-translate-y-1">
      {/* Visual Image Container */}
      <div className="relative aspect-square w-full bg-[#F1EDE4] overflow-hidden">
        {/* Product Image */}
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={getProductImage(product.id)}
            alt={product.name}
            width={400}
            height={400}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />
        </Link>

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 min-w-[40px] min-h-[40px] flex items-center justify-center ${
            isSaved
              ? 'bg-[#6D1F2A] text-[#F8F5F0] shadow-md scale-110'
              : 'bg-white/85 backdrop-blur-xs text-stone-700 hover:text-[#6D1F2A] hover:bg-white shadow-xs'
          }`}
          aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current text-[#C8A96A]' : ''}`} />
        </button>

        {/* Bestseller or New Tag */}
        {product.isBestseller && (
          <span className="absolute top-3 left-3 bg-[#6D1F2A] text-[#F8F5F0] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm shadow-xs border border-[#C8A96A]/40">
            Royal Bestseller
          </span>
        )}
        {!product.isBestseller && product.isNewArrival && (
          <span className="absolute top-3 left-3 bg-[#C8A96A] text-[#1C1C1C] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm shadow-xs">
            New Arrival
          </span>
        )}

        {/* Quick View Button (Slide-up on Desktop) */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 hidden sm:block">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="w-full py-2.5 bg-[#6D1F2A]/95 backdrop-blur-xs text-[#F8F5F0] hover:bg-[#52161F] rounded-xl text-xs font-semibold tracking-wider uppercase shadow-md flex items-center justify-center gap-1.5 transition-colors border border-[#C8A96A]/50"
          >
            <Eye className="w-3.5 h-3.5 text-[#C8A96A]" />
            Quick View
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Availability */}
          <div className="flex items-center justify-between text-[11px] text-stone-500 mb-1">
            <span className="truncate font-medium">{product.category}</span>
            <span className="text-emerald-800 font-semibold flex items-center gap-1 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block" /> In Stock
            </span>
          </div>

          {/* Title */}
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-serif-luxury font-bold text-lg text-[#1C1C1C] hover:text-[#6D1F2A] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Color Chips */}
          <div className="flex items-center gap-1.5 mt-2">
            {product.colors.map((color) => {
              const isSelected = selectedColor === color;
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`text-[10px] px-2 py-0.5 rounded-full border transition-all ${
                    isSelected
                      ? 'border-[#6D1F2A] bg-[#6D1F2A]/10 text-[#6D1F2A] font-semibold'
                      : 'border-stone-200 text-stone-600 hover:border-stone-400 bg-white'
                  }`}
                  title={color}
                >
                  {color.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing and Action */}
        <div className="mt-4 pt-3 border-t border-[#C8A96A]/20 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-bold text-[#6D1F2A] tabular-nums">
                {formatINR(product.salePrice)}
              </span>
              <span className="text-xs text-stone-400 line-through tabular-nums">
                {formatINR(product.mrp)}
              </span>
            </div>
            <p className="text-[10px] text-stone-500 font-medium">Udaipur Handcrafted</p>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, selectedColor, 1)}
            className="px-3.5 py-2 bg-[#C8A96A] hover:bg-[#DEC28C] text-[#1C1C1C] rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow-xs min-h-[40px]"
            aria-label={`Add ${product.name} to Bag`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#1C1C1C]" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
