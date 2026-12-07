/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { Product, CartItem } from '../types.ts';
import { SITE_CONFIG } from '../data/site.ts';
import {
  getStoredCart,
  setStoredCart,
  getStoredWishlist,
  setStoredWishlist,
  getStoredEdition,
  setStoredEdition,
  WebsiteEdition
} from '../lib/storage.ts';

interface StoreContextType {
  cart: CartItem[];
  cartCount: number;
  addToCart: (product: Product, selectedColor?: string, quantity?: number) => void;
  removeFromCart: (productId: number, selectedColor: string) => void;
  updateQuantity: (productId: number, selectedColor: string, delta: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  // Promo code engine
  promoCodeInput: string;
  setPromoCodeInput: (code: string) => void;
  appliedPromo: { code: string; discount: number; description: string } | null;
  promoError: string | null;
  applyPromoCode: (codeToApply?: string) => boolean;
  removePromoCode: () => void;

  // Totals
  subtotal: number;
  discountAmount: number;
  shippingAmount: number;
  totalAmount: number;
  freeShippingProgress: {
    remaining: number;
    progressPercent: number;
    isFree: boolean;
  };

  // Wishlist
  wishlist: number[];
  wishlistCount: number;
  toggleWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;

  // Quick View Modal
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  // Theme / Experience Edition (Palace Flagship vs Classic Mewar Boutique)
  edition: WebsiteEdition;
  setEdition: (edition: WebsiteEdition) => void;
  toggleEdition: () => void;

  // Toast notification
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [edition, setEditionState] = useState<WebsiteEdition>(() => getStoredEdition());
  const [cart, setCart] = useState<CartItem[]>(() => getStoredCart());
  const [wishlist, setWishlist] = useState<number[]>(() => getStoredWishlist());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number; description: string } | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync to localStorage
  useEffect(() => {
    setStoredCart(cart);
  }, [cart]);

  useEffect(() => {
    setStoredWishlist(wishlist);
  }, [wishlist]);

  useEffect(() => {
    setStoredEdition(edition);
  }, [edition]);

  const setEdition = useCallback((newEdition: WebsiteEdition) => {
    setEditionState(newEdition);
    setStoredEdition(newEdition);
    showToast(`Switched to ${newEdition === 'palace' ? 'Royal Palace Flagship' : 'Classic Mewar Boutique'} view.`);
  }, []);

  const toggleEdition = useCallback(() => {
    setEditionState((prev) => {
      const next = prev === 'palace' ? 'classic' : 'palace';
      setStoredEdition(next);
      return next;
    });
  }, []);

  // Lock body scroll when modals or drawers are open
  useEffect(() => {
    if (isCartOpen || isWishlistOpen || quickViewProduct !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen, isWishlistOpen, quickViewProduct]);

  // Toast helper
  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  const addToCart = useCallback((product: Product, selectedColor?: string, quantity: number = 1) => {
    const color = selectedColor || product.colors[0];
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === color
      );

      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity
        };
        return next;
      }

      return [...prev, { product, selectedColor: color, quantity }];
    });

    showToast(`Added "${product.name}" to your bag.`);
    setIsCartOpen(true);
  }, [showToast]);

  const removeFromCart = useCallback((productId: number, selectedColor: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedColor === selectedColor))
    );
  }, []);

  const updateQuantity = useCallback((productId: number, selectedColor: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId && item.selectedColor === selectedColor) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedPromo(null);
  }, []);

  // Cart Subtotal
  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.product.salePrice * item.quantity, 0);
  }, [cart]);

  // Free shipping progress calculation
  const freeShippingProgress = useMemo(() => {
    const threshold = SITE_CONFIG.freeShippingThreshold;
    const remaining = Math.max(0, threshold - subtotal);
    const progressPercent = Math.min(100, Math.round((subtotal / threshold) * 100));
    return {
      remaining,
      progressPercent,
      isFree: subtotal >= threshold && subtotal > 0
    };
  }, [subtotal]);

  // Promo code validation
  const applyPromoCode = useCallback((codeToApply?: string) => {
    const code = (codeToApply || promoCodeInput).trim().toUpperCase();
    setPromoError(null);

    if (!code) {
      setPromoError('Please enter a coupon code.');
      return false;
    }

    if (code === 'WELCOME10') {
      const discount = Math.round(subtotal * 0.1);
      setAppliedPromo({
        code: 'WELCOME10',
        discount,
        description: '10% Welcome Discount applied'
      });
      showToast('Coupon WELCOME10 applied (10% off)!');
      return true;
    }

    if (code === 'CLASERA100') {
      const discount = Math.min(100, subtotal);
      setAppliedPromo({
        code: 'CLASERA100',
        discount,
        description: '₹100 Flat Heritage Discount applied'
      });
      showToast('Coupon CLASERA100 applied (₹100 off)!');
      return true;
    }

    setPromoError('Invalid coupon code. Try WELCOME10 or CLASERA100.');
    return false;
  }, [promoCodeInput, subtotal, showToast]);

  const removePromoCode = useCallback(() => {
    setAppliedPromo(null);
    setPromoCodeInput('');
    setPromoError(null);
    showToast('Coupon removed.');
  }, [showToast]);

  // Recalculate discount if subtotal changes
  const discountAmount = useMemo(() => {
    if (!appliedPromo) return 0;
    if (appliedPromo.code === 'WELCOME10') {
      return Math.round(subtotal * 0.1);
    }
    if (appliedPromo.code === 'CLASERA100') {
      return Math.min(100, subtotal);
    }
    return 0;
  }, [appliedPromo, subtotal]);

  const shippingAmount = useMemo(() => {
    if (cart.length === 0) return 0;
    return subtotal >= SITE_CONFIG.freeShippingThreshold ? 0 : SITE_CONFIG.flatShippingRate;
  }, [cart.length, subtotal]);

  const totalAmount = useMemo(() => {
    return Math.max(0, subtotal - discountAmount + shippingAmount);
  }, [subtotal, discountAmount, shippingAmount]);

  const cartCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  // Wishlist actions
  const toggleWishlist = useCallback((productId: number) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from your Wishlist.');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to your Wishlist.');
        return [...prev, productId];
      }
    });
  }, [showToast]);

  const isInWishlist = useCallback((productId: number) => {
    return wishlist.includes(productId);
  }, [wishlist]);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        promoCodeInput,
        setPromoCodeInput,
        appliedPromo,
        promoError,
        applyPromoCode,
        removePromoCode,
        subtotal,
        discountAmount,
        shippingAmount,
        totalAmount,
        freeShippingProgress,
        wishlist,
        wishlistCount: wishlist.length,
        toggleWishlist,
        isInWishlist,
        isWishlistOpen,
        setIsWishlistOpen,
        quickViewProduct,
        setQuickViewProduct,
        edition,
        setEdition,
        toggleEdition,
        toastMessage,
        showToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
