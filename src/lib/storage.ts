/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CartItem } from '../types.ts';

const CART_KEY = 'clasera_cart_v1';
const WISHLIST_KEY = 'clasera_wishlist_v1';
const EDITION_KEY = 'clasera_edition_v1';

export type WebsiteEdition = 'palace' | 'classic';

export function getStoredEdition(): WebsiteEdition {
  try {
    const raw = localStorage.getItem(EDITION_KEY);
    if (raw === 'classic' || raw === 'palace') return raw;
    return 'palace';
  } catch {
    return 'palace';
  }
}

export function setStoredEdition(edition: WebsiteEdition): void {
  try {
    localStorage.setItem(EDITION_KEY, edition);
  } catch (err) {
    console.warn('Could not save edition to localStorage', err);
  }
}

export function getStoredCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.warn('Could not read cart from localStorage', err);
    return [];
  }
}

export function setStoredCart(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch (err) {
    console.warn('Could not save cart to localStorage', err);
  }
}

export function getStoredWishlist(): number[] {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.warn('Could not read wishlist from localStorage', err);
    return [];
  }
}

export function setStoredWishlist(ids: number[]): void {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
  } catch (err) {
    console.warn('Could not save wishlist to localStorage', err);
  }
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}
