/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, Sparkles, Tag, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext.tsx';
import { formatINR } from '../lib/storage.ts';
import { getProductImage } from '../data/images.ts';
import { getCartWhatsAppUrl } from '../lib/submit.ts';
import { SITE_CONFIG } from '../data/site.ts';
import { Link } from 'react-router-dom';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    discountAmount,
    shippingAmount,
    totalAmount,
    freeShippingProgress,
    promoCodeInput,
    setPromoCodeInput,
    appliedPromo,
    promoError,
    applyPromoCode,
    removePromoCode
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [showQuickDetails, setShowQuickDetails] = useState(false);

  const orderWhatsAppUrl = useMemo(() => {
    let url = getCartWhatsAppUrl(
      cart,
      subtotal,
      discountAmount,
      shippingAmount,
      totalAmount,
      appliedPromo?.code
    );

    if (customerName.trim() || customerCity.trim()) {
      const extra = `\n👤 *Customer:* ${customerName.trim() || 'Valued Patron'}${
        customerCity.trim() ? ` (${customerCity.trim()})` : ''
      }`;
      url += encodeURIComponent(extra);
    }

    return url;
  }, [cart, subtotal, discountAmount, shippingAmount, totalAmount, appliedPromo, customerName, customerCity]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Container */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F8F5F0] text-[#1C1C1C] flex flex-col shadow-2xl border-l border-[#C8A96A]/30 transform transition-transform duration-300 ease-in-out">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#C8A96A]/20 bg-[#F1EDE4]/60">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#6D1F2A]" />
              <h2 className="text-xl font-bold font-serif-luxury text-[#6D1F2A]">Your Shopping Bag</h2>
              <span className="text-xs text-stone-500 tabular-nums">
                ({cart.reduce((a, b) => a + b.quantity, 0)} items)
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-stone-500 hover:text-[#6D1F2A] rounded-full transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close Bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          <div className="px-6 py-3.5 bg-[#FAF8F5] border-b border-[#C8A96A]/20">
            {freeShippingProgress.isFree ? (
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-800">
                <Sparkles className="w-4 h-4 text-[#C8A96A]" />
                <span>You have unlocked <strong>FREE Pan-India Delivery!</strong></span>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-stone-700">
                  <span>
                    Add <strong>{formatINR(freeShippingProgress.remaining)}</strong> more for FREE shipping
                  </span>
                  <span className="text-[11px] font-semibold text-[#6D1F2A]">
                    {freeShippingProgress.progressPercent}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#C8A96A] to-[#6D1F2A] transition-all duration-300 rounded-full"
                    style={{ width: `${freeShippingProgress.progressPercent}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {cart.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#F1EDE4] flex items-center justify-center text-[#C8A96A]">
                  <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="text-lg font-bold font-serif-luxury text-[#6D1F2A]">Your bag is empty</h3>
                <p className="text-xs text-stone-500 max-w-xs mx-auto">
                  Explore our handcrafted bridal potlis, mirror totes, and royal kundan clutches from Udaipur.
                </p>
                <Link
                  to="/collection"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#6D1F2A] text-[#F8F5F0] text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#52161F] transition-colors"
                >
                  Explore Handbags <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedColor}`}
                  className="flex gap-4 p-3 bg-white border border-[#C8A96A]/20 rounded-xl shadow-xs"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-20 shrink-0 bg-[#F1EDE4] rounded-lg overflow-hidden border border-[#C8A96A]/30">
                    <img
                      src={getProductImage(item.product.id)}
                      alt={item.product.name}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-sm font-semibold text-[#1C1C1C] line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                          className="text-stone-400 hover:text-red-700 p-1 transition-colors"
                          aria-label={`Remove ${item.product.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[11px] text-stone-500">
                        {item.product.sku} · <span className="font-medium text-[#6D1F2A]">{item.selectedColor}</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.selectedColor, -1)}
                          className="p-1 hover:bg-stone-200 transition-colors text-stone-600 rounded-l-lg min-w-[32px] min-h-[32px] flex items-center justify-center"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-semibold tabular-nums text-stone-800">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.selectedColor, 1)}
                          className="p-1 hover:bg-stone-200 transition-colors text-stone-600 rounded-r-lg min-w-[32px] min-h-[32px] flex items-center justify-center"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Pricing */}
                      <div className="text-right">
                        <p className="text-xs font-bold text-[#6D1F2A] tabular-nums">
                          {formatINR(item.product.salePrice * item.quantity)}
                        </p>
                        <p className="text-[10px] text-stone-400 line-through tabular-nums">
                          {formatINR(item.product.mrp * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Module */}
          {cart.length > 0 && (
            <div className="p-6 bg-[#F1EDE4]/80 border-t border-[#C8A96A]/30 space-y-4">
              {/* Promo Code Input */}
              <div className="space-y-1">
                {appliedPromo ? (
                  <div className="flex items-center justify-between p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs">
                    <div className="flex items-center gap-1.5 text-emerald-800 font-medium">
                      <Tag className="w-3.5 h-3.5" />
                      <span>{appliedPromo.description}</span>
                    </div>
                    <button
                      type="button"
                      onClick={removePromoCode}
                      className="text-emerald-700 hover:text-emerald-900 font-bold underline text-[11px]"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      applyPromoCode();
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={promoCodeInput}
                      onChange={(e) => setPromoCodeInput(e.target.value.toUpperCase())}
                      placeholder="Coupon: WELCOME10 or CLASERA100"
                      className="flex-1 px-3 py-2 text-xs bg-white border border-[#C8A96A]/40 rounded-lg focus:outline-none focus:border-[#6D1F2A] uppercase tracking-wider text-stone-800"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#6D1F2A] text-[#F8F5F0] text-xs font-semibold rounded-lg hover:bg-[#52161F] transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {promoError && (
                  <p className="text-[11px] text-red-700 font-medium">{promoError}</p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-stone-700 pt-2 border-t border-[#C8A96A]/20">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="font-semibold tabular-nums text-stone-900">{formatINR(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-800">
                    <span>Discount</span>
                    <span className="font-semibold tabular-nums">-{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Pan-India Delivery</span>
                  <span className="font-semibold tabular-nums">
                    {shippingAmount === 0 ? (
                      <span className="text-emerald-800">FREE</span>
                    ) : (
                      formatINR(shippingAmount)
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#6D1F2A] pt-2 border-t border-[#C8A96A]/20">
                  <span>Total Payable</span>
                  <span className="tabular-nums">{formatINR(totalAmount)}</span>
                </div>
              </div>

              {/* Optional Quick Details for delivery concierge */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowQuickDetails(!showQuickDetails)}
                  className="text-[11px] text-[#6D1F2A] hover:underline flex items-center gap-1 font-medium"
                >
                  {showQuickDetails ? '− Hide delivery note' : '+ Add delivery note/city (optional)'}
                </button>
                {showQuickDetails && (
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="px-2.5 py-1.5 text-xs bg-white border border-stone-300 rounded-md"
                    />
                    <input
                      type="text"
                      placeholder="Your City"
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      className="px-2.5 py-1.5 text-xs bg-white border border-stone-300 rounded-md"
                    />
                  </div>
                )}
              </div>

              {/* Primary 1-Tap WhatsApp Checkout */}
              <a
                href={orderWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-[0.98] min-h-[44px]"
              >
                <span>Order Entire Bag on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <p className="text-[10px] text-center text-stone-500">
                Direct artisan order confirmation · Pan-India delivery from Udaipur
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
