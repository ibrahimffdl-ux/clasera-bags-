/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, Heart, ShoppingBag, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext.tsx';
import { SITE_CONFIG } from '../data/site.ts';

export const MobileBottomBar: React.FC = () => {
  const { cartCount, wishlistCount, setIsCartOpen, setIsWishlistOpen } = useStore();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#F8F5F0]/95 backdrop-blur-md border-t border-[#C8A96A]/30 safe-pb shadow-lg">
      <div className="grid grid-cols-5 h-14 items-center">
        {/* Home */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center h-full transition-colors ${
              isActive ? 'text-[#6D1F2A]' : 'text-stone-600'
            }`
          }
          aria-label="Home"
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] tracking-tight mt-0.5 font-medium">Home</span>
        </NavLink>

        {/* Shop / Collection */}
        <NavLink
          to="/collection"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center h-full transition-colors ${
              isActive ? 'text-[#6D1F2A]' : 'text-stone-600'
            }`
          }
          aria-label="Shop Collection"
        >
          <Compass className="w-5 h-5" />
          <span className="text-[10px] tracking-tight mt-0.5 font-medium">Shop</span>
        </NavLink>

        {/* Wishlist */}
        <button
          type="button"
          onClick={() => setIsWishlistOpen(true)}
          className="relative flex flex-col items-center justify-center h-full text-stone-600 hover:text-[#6D1F2A] transition-colors"
          aria-label={`Wishlist, ${wishlistCount} items`}
        >
          <Heart className="w-5 h-5" />
          {wishlistCount > 0 && (
            <span className="absolute top-1.5 right-4 bg-[#6D1F2A] text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center tabular-nums">
              {wishlistCount}
            </span>
          )}
          <span className="text-[10px] tracking-tight mt-0.5 font-medium">Wishlist</span>
        </button>

        {/* Bag */}
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center h-full text-stone-600 hover:text-[#6D1F2A] transition-colors"
          aria-label={`Shopping Bag, ${cartCount} items`}
        >
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute top-1.5 right-4 bg-[#6D1F2A] text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
          <span className="text-[10px] tracking-tight mt-0.5 font-medium">Bag</span>
        </button>

        {/* WhatsApp Direct */}
        <a
          href={SITE_CONFIG.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center h-full text-emerald-700 hover:text-emerald-800 transition-colors"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 text-emerald-600" />
          <span className="text-[10px] tracking-tight mt-0.5 font-medium">Chat</span>
        </a>
      </div>
    </div>
  );
};
