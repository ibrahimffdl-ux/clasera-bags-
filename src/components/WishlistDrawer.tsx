/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext.tsx';
import { PRODUCTS } from '../data/products.ts';
import { formatINR } from '../lib/storage.ts';
import { getProductImage } from '../data/images.ts';
import { Link } from 'react-router-dom';

export const WishlistDrawer: React.FC = () => {
  const { wishlist, isWishlistOpen, setIsWishlistOpen, toggleWishlist, addToCart } = useStore();

  if (!isWishlistOpen) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-label="Wishlist">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsWishlistOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F8F5F0] text-[#1C1C1C] flex flex-col shadow-2xl border-l border-[#C8A96A]/30">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#C8A96A]/20 bg-[#F1EDE4]/60">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#6D1F2A] fill-[#6D1F2A]" />
              <h2 className="text-xl font-bold font-serif-luxury text-[#6D1F2A]">Your Wishlist</h2>
              <span className="text-xs text-stone-500 tabular-nums">({savedProducts.length} items)</span>
            </div>
            <button
              type="button"
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 text-stone-500 hover:text-[#6D1F2A] rounded-full transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close Wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {savedProducts.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#F1EDE4] flex items-center justify-center text-[#C8A96A]">
                  <Heart className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="text-lg font-bold font-serif-luxury text-[#6D1F2A]">No saved items yet</h3>
                <p className="text-xs text-stone-500 max-w-xs mx-auto">
                  Click the heart icon on any handbag you adore to keep track of your favorites.
                </p>
                <Link
                  to="/collection"
                  onClick={() => setIsWishlistOpen(false)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#6D1F2A] text-[#F8F5F0] text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#52161F] transition-colors"
                >
                  Explore Collection <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              savedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-4 p-3 bg-white border border-[#C8A96A]/20 rounded-xl shadow-xs"
                >
                  <Link
                    to={`/product/${product.id}`}
                    onClick={() => setIsWishlistOpen(false)}
                    className="w-20 h-20 shrink-0 bg-[#F1EDE4] rounded-lg overflow-hidden border border-[#C8A96A]/30"
                  >
                    <img
                      src={getProductImage(product.id)}
                      alt={product.name}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <Link
                          to={`/product/${product.id}`}
                          onClick={() => setIsWishlistOpen(false)}
                          className="text-sm font-semibold text-[#1C1C1C] hover:text-[#6D1F2A] line-clamp-1"
                        >
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          className="text-stone-400 hover:text-red-700 p-1 transition-colors"
                          aria-label={`Remove ${product.name} from wishlist`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[11px] text-stone-500">
                        {product.sku} · {product.category}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs font-bold text-[#6D1F2A] tabular-nums">
                        {formatINR(product.salePrice)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(product, product.colors[0], 1);
                          toggleWishlist(product.id);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#6D1F2A] text-[#F8F5F0] rounded-lg text-xs font-medium hover:bg-[#52161F] transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Move to Bag
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
