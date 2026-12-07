/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronDown, Sparkles, Truck, RotateCcw, ShieldCheck } from 'lucide-react';
import { PaisleyDivider } from '../components/PaisleyMotif.tsx';
import { SITE_CONFIG } from '../data/site.ts';

export const Policies: React.FC = () => {
  const [openSection, setOpenSection] = useState<'shipping' | 'returns' | 'privacy'>('shipping');

  const toggleSection = (section: 'shipping' | 'returns' | 'privacy') => {
    setOpenSection(openSection === section ? ('' as any) : section);
  };

  return (
    <div className="bg-[#F8F5F0] min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6D1F2A]/10 text-[#6D1F2A] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" /> Brand Transparency
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif-luxury text-[#6D1F2A]">
            Customer Policies & Guarantees
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-stone-600">
            Clear guidelines for shipping timelines, return/exchange protocols, and data privacy.
          </p>
          <PaisleyDivider className="my-5" />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {/* 1. Shipping Policy Accordion */}
          <div className="bg-white rounded-2xl border border-[#C8A96A]/30 overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleSection('shipping')}
              className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-[#FAF8F5] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#F1EDE4] flex items-center justify-center text-[#6D1F2A]">
                  <Truck className="w-4 h-4 text-[#C8A96A]" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-serif-luxury text-[#1C1C1C]">
                    Pan-India Shipping & Delivery Policy
                  </h3>
                  <span className="text-[11px] text-stone-500">
                    Free shipping on orders over ₹{SITE_CONFIG.freeShippingThreshold.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-stone-400 transition-transform duration-200 ${
                  openSection === 'shipping' ? 'rotate-180 text-[#6D1F2A]' : ''
                }`}
              />
            </button>

            {openSection === 'shipping' && (
              <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-stone-700 space-y-3 border-t border-stone-100 leading-relaxed">
                <p>
                  <strong>Dispatch Location:</strong> All orders are packaged with protective bubble cushioning and dispatched directly from our workshop inside 72 Hatipole, Udaipur, Rajasthan 313001.
                </p>
                <p>
                  <strong>Timelines:</strong> Orders are processed and dispatched within 24 to 48 hours of order confirmation. Delivery to metro cities (Delhi, Mumbai, Bengaluru, Jaipur, Ahmedabad) typically takes 3 to 5 business days. Other regions take 5 to 7 business days.
                </p>
                <p>
                  <strong>Shipping Rates:</strong>
                  <br />
                  • Orders of <strong>₹{SITE_CONFIG.freeShippingThreshold.toLocaleString('en-IN')} or above</strong>: 100% FREE express pan-India shipping.
                  <br />
                  • Orders below ₹{SITE_CONFIG.freeShippingThreshold.toLocaleString('en-IN')}: A flat subsidised rate of ₹{SITE_CONFIG.flatShippingRate} is charged.
                </p>
                <p>
                  <strong>Tracking:</strong> Upon dispatch, our team sends your direct tracking link and courier AWB via WhatsApp and SMS.
                </p>
              </div>
            )}
          </div>

          {/* 2. Returns & Exchanges Accordion */}
          <div className="bg-white rounded-2xl border border-[#C8A96A]/30 overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleSection('returns')}
              className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-[#FAF8F5] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#F1EDE4] flex items-center justify-center text-[#6D1F2A]">
                  <RotateCcw className="w-4 h-4 text-[#C8A96A]" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-serif-luxury text-[#1C1C1C]">
                    7-Day Handcrafted Return & Exchange Policy
                  </h3>
                  <span className="text-[11px] text-stone-500">
                    Artisan quality inspection and replacement protocol
                  </span>
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-stone-400 transition-transform duration-200 ${
                  openSection === 'returns' ? 'rotate-180 text-[#6D1F2A]' : ''
                }`}
              />
            </button>

            {openSection === 'returns' && (
              <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-stone-700 space-y-3 border-t border-stone-100 leading-relaxed">
                <p>
                  Because every CLASERA bag is handcrafted using genuine textiles, mirror work, and metallic framing, minor individual needlework variations are the hallmark of authentic artisan creation.
                </p>
                <p>
                  <strong>Eligibility for Exchange:</strong>
                  <br />
                  • If an item arrives damaged in transit or defective, please contact us within <strong>7 days</strong> of delivery on WhatsApp ({SITE_CONFIG.phoneDisplay}) with a short photo/video.
                  <br />
                  • Items must be unused, in their original protective dust bag, with original tags intact.
                </p>
                <p>
                  <strong>Replacement Process:</strong> Once verified by our team, we arrange a pickup and immediately dispatch a brand-new replacement piece or provide a store credit voucher according to your preference.
                </p>
              </div>
            )}
          </div>

          {/* 3. Privacy Policy Accordion */}
          <div className="bg-white rounded-2xl border border-[#C8A96A]/30 overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleSection('privacy')}
              className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-[#FAF8F5] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#F1EDE4] flex items-center justify-center text-[#6D1F2A]">
                  <ShieldCheck className="w-4 h-4 text-[#C8A96A]" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-serif-luxury text-[#1C1C1C]">
                    Privacy & Data Protection Policy
                  </h3>
                  <span className="text-[11px] text-stone-500">
                    Your contact and order information is strictly confidential
                  </span>
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-stone-400 transition-transform duration-200 ${
                  openSection === 'privacy' ? 'rotate-180 text-[#6D1F2A]' : ''
                }`}
              />
            </button>

            {openSection === 'privacy' && (
              <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-stone-700 space-y-3 border-t border-stone-100 leading-relaxed">
                <p>
                  At CLASERA BAGS, we respect your personal privacy. When you browse our digital storefront, create a wishlist, or communicate with us on WhatsApp:
                </p>
                <p>
                  <strong>Data Storage:</strong> Your shopping bag and wishlist are preserved exclusively inside your own browser using standard localStorage for your shopping convenience. We never sell, rent, or trade your contact numbers or email addresses with any advertising networks.
                </p>
                <p>
                  <strong>WhatsApp Communication:</strong> Your contact details and order histories are utilized solely by our in-house team to coordinate order packing, pan-India courier updates, and direct patron assistance.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Assistance Card */}
        <div className="mt-12 p-6 bg-[#F1EDE4] rounded-2xl border border-[#C8A96A]/30 text-center space-y-2">
          <p className="text-xs font-semibold text-[#6D1F2A] uppercase tracking-wider">
            Need Clarification on an Order?
          </p>
          <p className="text-xs text-stone-600">
            Reach our concierge team directly on WhatsApp at <strong>{SITE_CONFIG.phoneDisplay}</strong> or call us anytime during shop hours.
          </p>
        </div>
      </div>
    </div>
  );
};
