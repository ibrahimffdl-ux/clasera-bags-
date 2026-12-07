/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Crown, MessageCircle, Heart, ShoppingBag, ShieldCheck, ArrowRight } from 'lucide-react';
import { ClaseraLogo, PaisleyDivider } from './PaisleyMotif.tsx';
import { SITE_CONFIG } from '../data/site.ts';
import { useStore } from '../context/StoreContext.tsx';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose }) => {
  const { wishlistCount, cartCount, setIsWishlistOpen, setIsCartOpen } = useStore();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="CLASERA Royal Patron Account"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-[#F8F5F0] rounded-3xl shadow-2xl border-2 border-[#C8A96A] overflow-hidden z-10 animate-fadeIn">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-stone-500 hover:text-[#6D1F2A] rounded-full bg-white/80 hover:bg-white shadow-xs transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="bg-[#6D1F2A] text-[#F8F5F0] px-8 pt-8 pb-6 text-center border-b border-[#C8A96A]">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#52161F] border border-[#C8A96A] flex items-center justify-center text-[#C8A96A] mb-3">
            <Crown className="w-6 h-6" />
          </div>
          <ClaseraLogo inverted size="sm" />
          <h2 className="text-xl font-bold font-serif-luxury mt-2">
            The Royal Patron Circle
          </h2>
          <p className="text-xs text-[#C8A96A] tracking-wider uppercase mt-1">
            Concierge Services & Private Orders
          </p>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="text-center text-xs text-stone-600 leading-relaxed">
            At CLASERA BAGS, each creation is handcrafted in Udaipur. We provide personalized direct concierge service rather than complex passwords or third-party tracking portals.
          </div>

          {/* Quick Access Tiles */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                setIsWishlistOpen(true);
              }}
              className="p-4 rounded-2xl bg-white border border-[#C8A96A]/30 text-left hover:border-[#6D1F2A] transition-all hover:shadow-sm"
            >
              <Heart className="w-5 h-5 text-[#6D1F2A] mb-2" />
              <p className="font-semibold text-xs text-stone-900">Saved Wishlist</p>
              <p className="text-[11px] text-stone-500">{wishlistCount} items saved</p>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                setIsCartOpen(true);
              }}
              className="p-4 rounded-2xl bg-white border border-[#C8A96A]/30 text-left hover:border-[#6D1F2A] transition-all hover:shadow-sm"
            >
              <ShoppingBag className="w-5 h-5 text-[#6D1F2A] mb-2" />
              <p className="font-semibold text-xs text-stone-900">Active Bag</p>
              <p className="text-[11px] text-stone-500">{cartCount} items ready</p>
            </button>
          </div>

          {/* Concierge Assistance */}
          <div className="p-4 rounded-2xl bg-[#F1EDE4] border border-[#C8A96A]/40 space-y-3">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#C8A96A] shrink-0 mt-0.5" />
              <div className="text-xs text-stone-700">
                <strong className="block text-stone-900 mb-0.5">Order Status & Live Tracking</strong>
                For delivery updates, parcel AWB numbers, or bespoke bridal custom orders, contact our Udaipur workshop directly on WhatsApp.
              </div>
            </div>

            <a
              href={`${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(
                'नमस्ते CLASERA BAGS, I would like to check on my order / inquire with the concierge.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Message Workshop Concierge
            </a>
          </div>

          <div className="text-center text-[11px] text-stone-500">
            72, Inside Hatipole, Udaipur, Rajasthan 313001 · Phone: {SITE_CONFIG.phoneDisplay}
          </div>
        </div>
      </div>
    </div>
  );
};
