/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, ShoppingBag, Check, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext.tsx';
import { formatINR } from '../lib/storage.ts';
import { getProductImage } from '../data/images.ts';
import { getProductWhatsAppUrl } from '../lib/submit.ts';
import { Link } from 'react-router-dom';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useStore();
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  if (!quickViewProduct) return null;

  const activeColor = selectedColor || quickViewProduct.colors[0];

  const handleAdd = () => {
    addToCart(quickViewProduct, activeColor, quantity);
    setQuickViewProduct(null);
  };

  const handleWhatsApp = () => {
    const url = getProductWhatsAppUrl(quickViewProduct, activeColor, quantity);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={quickViewProduct.name}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => setQuickViewProduct(null)}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl bg-[#F8F5F0] rounded-2xl shadow-2xl border border-[#C8A96A]/30 overflow-hidden z-10 animate-fadeIn">
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-20 p-2 text-stone-500 hover:text-[#6D1F2A] rounded-full bg-white/80 hover:bg-white shadow-xs transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Visual Showcase */}
          <div className="relative bg-[#F1EDE4] flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-[#C8A96A]/20">
            <div className="w-full max-w-xs aspect-square rounded-xl overflow-hidden shadow-inner border border-[#C8A96A]/30">
              <img
                src={getProductImage(quickViewProduct.id)}
                alt={quickViewProduct.name}
                width={320}
                height={320}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-4 left-6 text-[10px] uppercase tracking-widest text-[#C8A96A] font-semibold">
              Handcrafted in Udaipur
            </div>
          </div>

          {/* Product Purchase Module */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div>
              {/* Category & SKU */}
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <span>{quickViewProduct.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{quickViewProduct.sku}</span>
              </div>

              {/* Title */}
              <h3 className="mt-1 text-2xl font-bold font-serif-luxury text-[#6D1F2A]">
                {quickViewProduct.name}
              </h3>

              {/* Price */}
              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="text-xl font-bold text-[#6D1F2A] tabular-nums">
                  {formatINR(quickViewProduct.salePrice)}
                </span>
                <span className="text-sm text-stone-400 line-through tabular-nums">
                  {formatINR(quickViewProduct.mrp)}
                </span>
                <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-sm">
                  Save {Math.round(((quickViewProduct.mrp - quickViewProduct.salePrice) / quickViewProduct.mrp) * 100)}%
                </span>
              </div>

              <p className="mt-3 text-xs text-stone-600 line-clamp-3 leading-relaxed">
                {quickViewProduct.description}
              </p>

              {/* Color Swatches */}
              <div className="mt-5">
                <label className="block text-xs font-semibold text-stone-800 uppercase tracking-wider mb-2">
                  Select Shade: <span className="text-[#6D1F2A] font-bold">{activeColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.colors.map((color) => {
                    const isSelected = activeColor === color;
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                          isSelected
                            ? 'bg-[#6D1F2A] text-[#F8F5F0] border-[#6D1F2A] shadow-xs'
                            : 'bg-white text-stone-700 border-stone-300 hover:border-[#C8A96A]'
                        }`}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Specs: Material & Dimensions */}
              <div className="mt-4 pt-3 border-t border-[#C8A96A]/20 grid grid-cols-2 gap-2 text-[11px] text-stone-600">
                <div>
                  <span className="text-stone-400 block">Material:</span>
                  <span className="font-medium text-stone-800">{quickViewProduct.material}</span>
                </div>
                <div>
                  <span className="text-stone-400 block">Dimensions:</span>
                  <span className="font-medium text-stone-800">{quickViewProduct.dimensions}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 py-3 bg-[#6D1F2A] hover:bg-[#52161F] text-[#F8F5F0] rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors min-h-[44px]"
                >
                  <ShoppingBag className="w-4 h-4 text-[#C8A96A]" />
                  Add to Bag
                </button>

                <a
                  href={getProductWhatsAppUrl(quickViewProduct, activeColor, quantity)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors min-h-[44px]"
                  title="Direct WhatsApp Order"
                >
                  <span>Order</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="text-center">
                <Link
                  to={`/product/${quickViewProduct.id}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="text-xs text-[#6D1F2A] hover:underline font-medium inline-flex items-center gap-1"
                >
                  View full handcrafted details & gallery <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
