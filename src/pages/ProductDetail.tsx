/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Share2,
  Check,
  Truck,
  ShieldCheck,
  Sparkles,
  MapPin,
  ArrowRight,
  MessageCircle,
  Gem,
  Zap
} from 'lucide-react';
import { PRODUCTS } from '../data/products.ts';
import { useStore } from '../context/StoreContext.tsx';
import { formatINR } from '../lib/storage.ts';
import { getProductImage } from '../data/images.ts';
import { getProductWhatsAppUrl } from '../lib/submit.ts';
import { SITE_CONFIG } from '../data/site.ts';
import { ProductCard } from '../components/ProductCard.tsx';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart, toggleWishlist, isInWishlist, setIsCartOpen, showToast } = useStore();

  const product = PRODUCTS.find((p) => p.id === Number(id));

  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<'idle' | 'valid' | 'invalid'>('idle');

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 bg-[#F8F5F0]">
        <h2 className="text-2xl font-bold font-serif-luxury text-[#6D1F2A]">Piece Not Found</h2>
        <p className="mt-2 text-stone-600 text-sm">The handbag you are looking for has been archived.</p>
        <Link
          to="/collection"
          className="mt-6 px-6 py-2.5 bg-[#6D1F2A] text-white rounded-full text-xs font-semibold uppercase tracking-wider"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const isSaved = isInWishlist(product.id);
  const activeColor = selectedColor || product.colors[0];

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pincode.trim();
    if (/^\d{6}$/.test(clean)) {
      setPincodeStatus('valid');
    } else {
      setPincodeStatus('invalid');
    }
  };

  const handleDirectWhatsApp = () => {
    const url = getProductWhatsAppUrl(product, activeColor, quantity);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleBuyNow = () => {
    addToCart(product, activeColor, quantity);
    setIsCartOpen(true);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${product.name} | CLASERA BAGS`,
        text: product.description,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!');
    }
  };

  // Related products from same category or occasion
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.occasion === product.occasion)
  ).slice(0, 4);

  return (
    <div className="bg-[#F8F5F0] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-stone-500 mb-8 flex items-center gap-2" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-[#6D1F2A] transition-colors">Home</Link>
          <span>/</span>
          <Link to="/collection" className="hover:text-[#6D1F2A] transition-colors">Catalog</Link>
          <span>/</span>
          <Link
            to={`/collection?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#6D1F2A] transition-colors"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#1C1C1C] font-semibold truncate max-w-xs">{product.name}</span>
        </nav>

        {/* Product Purchase Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Gallery View (Left) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-[#F1EDE4] border-2 border-[#C8A96A]/40 shadow-lg">
              <img
                src={getProductImage(product.id)}
                alt={product.name}
                width={700}
                height={700}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-[#6D1F2A] text-[#F8F5F0] px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-[#C8A96A]">
                Handcrafted in Hatipole, Udaipur
              </div>
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShare}
                  className="p-3 rounded-full bg-white/90 text-stone-700 hover:text-[#6D1F2A] shadow-md transition-colors"
                  aria-label="Share product"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3 rounded-full transition-all ${
                    isSaved ? 'bg-[#6D1F2A] text-white shadow-md' : 'bg-white/90 text-stone-700 hover:text-[#6D1F2A]'
                  }`}
                  aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-current text-[#C8A96A]' : ''}`} />
                </button>
              </div>
            </div>

            {/* Thumbnail preview strip */}
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="aspect-video rounded-2xl overflow-hidden bg-white border border-[#C8A96A]/30 p-2 flex items-center justify-center shadow-xs"
                >
                  <img
                    src={getProductImage(product.id)}
                    alt={`${product.name} angle ${idx + 1}`}
                    width={140}
                    height={80}
                    className="max-h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Contiguous Purchase Module (Right) */}
          <div className="lg:col-span-5 space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-[#C8A96A]/40 shadow-sm">
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                <span className="font-semibold text-[#6D1F2A]">{product.category}</span>
                <span className="font-mono text-stone-400">SKU: {product.sku}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-serif-luxury text-[#1C1C1C]">
                {product.name}
              </h1>

              {/* Price & Availability */}
              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-bold text-[#6D1F2A] tabular-nums font-serif-luxury">
                  {formatINR(product.salePrice)}
                </span>
                <span className="text-base text-stone-400 line-through tabular-nums">
                  {formatINR(product.mrp)}
                </span>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-sm border border-emerald-200">
                  Save {Math.round(((product.mrp - product.salePrice) / product.mrp) * 100)}%
                </span>
              </div>

              {/* Availability Notice */}
              <div className="mt-2.5 flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                <span>In Stock · Dispatches from Udaipur within 24–48 Hours</span>
              </div>
            </div>

            {/* Color Variant Selector */}
            <div className="pt-4 border-t border-stone-100">
              <label className="block text-xs font-semibold text-stone-800 uppercase tracking-wider mb-2">
                Available Shades: <span className="text-[#6D1F2A] font-bold">{activeColor}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => {
                  const isSelected = activeColor === color;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-xl border transition-all ${
                        isSelected
                          ? 'bg-[#6D1F2A] text-[#F8F5F0] border-[#6D1F2A] shadow-xs'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-[#C8A96A]'
                      }`}
                    >
                      {color}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
              <label className="text-xs font-semibold text-stone-800 uppercase tracking-wider">
                Quantity
              </label>
              <div className="flex items-center border border-stone-300 rounded-xl bg-stone-50">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-stone-600 hover:bg-stone-200 transition-colors rounded-l-xl min-w-[36px]"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-3 text-xs font-bold text-stone-900 tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-stone-600 hover:bg-stone-200 transition-colors rounded-r-xl min-w-[36px]"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Primary Action Buttons (Add to Cart, Buy Now, WhatsApp Enquiry) */}
            <div className="space-y-2.5 pt-2">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => addToCart(product, activeColor, quantity)}
                  className="py-3.5 bg-[#C8A96A] hover:bg-[#DEC28C] text-[#1C1C1C] rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors min-h-[46px]"
                >
                  <ShoppingBag className="w-4 h-4 text-[#1C1C1C]" />
                  Add to Cart
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="py-3.5 bg-[#6D1F2A] hover:bg-[#52161F] text-[#F8F5F0] rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-colors min-h-[46px]"
                >
                  <Zap className="w-4 h-4 text-[#C8A96A]" />
                  Buy Now
                </button>
              </div>

              <button
                type="button"
                onClick={handleDirectWhatsApp}
                className="w-full py-3.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors min-h-[46px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order / Inquire on WhatsApp</span>
              </button>
            </div>

            {/* Pincode Availability Checker */}
            <div className="pt-4 border-t border-stone-100">
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C8A96A]" /> Pan-India Express Delivery Checker
              </label>
              <form onSubmit={handlePincodeCheck} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => {
                    setPincode(e.target.value.replace(/\D/g, ''));
                    setPincodeStatus('idle');
                  }}
                  placeholder="Enter 6-digit Pincode"
                  className="flex-1 px-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:border-[#6D1F2A] font-mono text-stone-800"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-stone-800 hover:bg-stone-900 text-white rounded-lg text-xs font-semibold uppercase tracking-wider"
                >
                  Verify
                </button>
              </form>
              {pincodeStatus === 'valid' && (
                <p className="mt-1.5 text-xs text-emerald-800 flex items-center gap-1 font-medium">
                  <Check className="w-3.5 h-3.5" /> Express delivery available! Dispatches from Udaipur within 24-48 hrs.
                </p>
              )}
              {pincodeStatus === 'invalid' && (
                <p className="mt-1.5 text-xs text-red-700 font-medium">
                  Please enter a valid 6-digit Indian pincode.
                </p>
              )}
            </div>

            {/* Material & Craftsmanship Specs */}
            <div className="pt-4 border-t border-stone-100 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Material & Embroidery</span>
                <span className="font-medium text-stone-800 text-right">{product.material}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Dimensions</span>
                <span className="font-medium text-stone-800">{product.dimensions}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Origin</span>
                <span className="font-medium text-stone-800">72 Inside Hatipole, Udaipur</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-stone-500">Wholesale Availability</span>
                <span className="font-bold text-[#6D1F2A]">Available (MOQ 6 pcs)</span>
              </div>
            </div>

            {/* Description */}
            <div className="pt-3 border-t border-stone-100">
              <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">
                Royal Craftsmanship Details
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                {product.description}
              </p>
            </div>
          </div>
        </div>

        {/* Related Products Carousel */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-[#C8A96A]/30">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8A96A]">
                  Artisan Recommendations
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-serif-luxury text-[#6D1F2A] mt-1">
                  You May Also Admire
                </h3>
              </div>
              <Link
                to="/collection"
                className="text-xs font-bold uppercase tracking-wider text-[#6D1F2A] hover:underline"
              >
                View Catalog →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
