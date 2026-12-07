/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Sparkles,
  Truck,
  ShieldCheck,
  CheckCircle2,
  Send,
  MessageCircle,
  Package,
  Layers,
  ArrowRight
} from 'lucide-react';
import { PaisleyDivider } from '../components/PaisleyMotif.tsx';
import { submitWholesaleInquiry, validateIndianPhone } from '../lib/submit.ts';
import { SITE_CONFIG } from '../data/site.ts';

export const Wholesale: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    city: '',
    phone: '',
    email: '',
    estimatedQuantity: '6 to 25 pcs',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide contact person name.';
    if (!formData.businessName.trim()) errs.businessName = 'Please provide boutique or company name.';
    if (!formData.city.trim()) errs.city = 'Please enter your city/state.';
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (!validateIndianPhone(formData.phone)) {
      errs.phone = 'Enter a valid 10-digit Indian phone (starts with 6-9).';
    }
    if (!formData.message.trim()) errs.message = 'Please specify items of interest or requirements.';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const message = [
      `*👑 WHOLESALE B2B INQUIRY — CLASERA BAGS*`,
      `*Contact Person:* ${formData.name.trim()}`,
      `*Business Name:* ${formData.businessName.trim()}`,
      `*City / Market:* ${formData.city.trim()}`,
      `*Phone:* ${formData.phone.trim()}`,
      formData.email ? `*Email:* ${formData.email.trim()}` : null,
      `*Estimated Quantity:* ${formData.estimatedQuantity} (MOQ 6 pcs)`,
      `*Details / Catalog Request:* ${formData.message.trim()}`
    ].filter(Boolean).join('\n');

    const whatsappUrl = `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
    setSubmittedWhatsAppUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const directWhatsAppFallbackUrl = `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(
    `*👑 WHOLESALE INQUIRY — CLASERA BAGS*\n*Business:* ${formData.businessName || 'Boutique'}\n*Contact:* ${formData.name || 'Owner'}\n*City:* ${formData.city || 'India'}\n*Qty:* ${formData.estimatedQuantity}\n*Notes:* ${formData.message || 'Please send wholesale catalog & prices'}`
  )}`;

  return (
    <div className="bg-[#F8F5F0] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6D1F2A]/10 text-[#6D1F2A] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" /> B2B & Boutique Resellers
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif-luxury text-[#6D1F2A]">
            Wholesale Partnerships
          </h1>
          <p className="mt-3 text-stone-700 text-sm sm:text-base leading-relaxed">
            Direct artisan manufacturing from Udaipur for bridal salons, ethnic boutiques, and corporate gifting. Minimum Order Quantity starting at just <strong>6 pieces</strong>.
          </p>
          <PaisleyDivider className="my-5" />
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#C8A96A]/30 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#F1EDE4] flex items-center justify-center text-[#6D1F2A] mb-4">
              <Package className="w-6 h-6 text-[#C8A96A]" />
            </div>
            <h2 className="text-lg font-bold font-serif-luxury text-[#1C1C1C] mb-1">
              Low MOQ (6 Pieces)
            </h2>
            <p className="text-xs text-stone-600 leading-relaxed">
              Curate diverse assortments without heavy capital locks. Mix and match categories and colors freely.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#C8A96A]/30 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#F1EDE4] flex items-center justify-center text-[#6D1F2A] mb-4">
              <ShieldCheck className="w-6 h-6 text-[#C8A96A]" />
            </div>
            <h2 className="text-lg font-bold font-serif-luxury text-[#1C1C1C] mb-1">
              Direct Artisan Pricing
            </h2>
            <p className="text-xs text-stone-600 leading-relaxed">
              Source right from the craft makers in Hatipole, Udaipur with attractive margins for your boutique retail.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#C8A96A]/30 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#F1EDE4] flex items-center justify-center text-[#6D1F2A] mb-4">
              <Truck className="w-6 h-6 text-[#C8A96A]" />
            </div>
            <h2 className="text-lg font-bold font-serif-luxury text-[#1C1C1C] mb-1">
              Pan-India Safe Transit
            </h2>
            <p className="text-xs text-stone-600 leading-relaxed">
              Bubble-cushioned individual packaging and door-to-door insured freight across every state and metro.
            </p>
          </div>
        </div>

        {/* How It Works (4 Steps) */}
        <div className="mb-20">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif-luxury text-[#6D1F2A]">
              How Wholesale Ordering Works
            </h2>
            <p className="text-xs text-stone-600 mt-1">Simple 4-step concierge procurement</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '1',
                title: 'Submit Inquiry',
                desc: 'Fill the form below or chat on WhatsApp with your target quantities and styles.'
              },
              {
                step: '2',
                title: 'Receive Catalog & Rates',
                desc: 'Our Hatipole team shares the wholesale PDF catalog with tier discounts within 2 hours.'
              },
              {
                step: '3',
                title: 'Sample or Order Lock',
                desc: 'Confirm your custom selection. Video inspection of finished pieces available.'
              },
              {
                step: '4',
                title: 'Dispatched from Udaipur',
                desc: 'Shipped via trusted courier with tracking number and GST invoice.'
              }
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white p-6 rounded-2xl border border-[#C8A96A]/25 relative flex flex-col justify-between"
              >
                <div>
                  <span className="w-8 h-8 rounded-full bg-[#6D1F2A] text-[#F8F5F0] text-xs font-bold flex items-center justify-center mb-3">
                    {item.step}
                  </span>
                  <h3 className="font-serif-luxury font-bold text-sm text-[#1C1C1C] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Wholesale Form Split Section */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-[#C8A96A]/30 shadow-lg">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif-luxury text-[#6D1F2A]">
              Wholesale Inquiry Form
            </h2>
            <p className="text-xs text-stone-600 mt-1">
              Submit your requirements. On submit, this opens WhatsApp with a prefilled message.
            </p>
          </div>

          {submittedWhatsAppUrl ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-emerald-900 font-serif-luxury">
                Inquiry Prepared Successfully!
              </h3>
              <p className="text-xs text-emerald-800 max-w-md mx-auto">
                If WhatsApp did not open automatically, click the button below to send your details directly to our Udaipur wholesale team.
              </p>
              <div className="pt-2">
                <a
                  href={submittedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md"
                >
                  <MessageCircle className="w-4 h-4" /> Open WhatsApp Chat
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {errors.form && (
                <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs">{errors.form}</div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-[#6D1F2A] focus:bg-white text-base sm:text-xs"
                  />
                  {errors.name && <p className="text-red-700 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Business / Boutique Name *
                  </label>
                  <input
                    type="text"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    placeholder="e.g. Royal Silks Boutique"
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-[#6D1F2A] focus:bg-white text-base sm:text-xs"
                  />
                  {errors.businessName && <p className="text-red-700 mt-1">{errors.businessName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    City & State *
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Mumbai, Maharashtra"
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-[#6D1F2A] focus:bg-white text-base sm:text-xs"
                  />
                  {errors.city && <p className="text-red-700 mt-1">{errors.city}</p>}
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Phone (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    maxLength={10}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                    placeholder="10-digit Indian phone number"
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-[#6D1F2A] focus:bg-white text-base sm:text-xs font-mono"
                  />
                  {errors.phone && <p className="text-red-700 mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="yourname@domain.com"
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-[#6D1F2A] focus:bg-white text-base sm:text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Estimated Quantity
                  </label>
                  <select
                    value={formData.estimatedQuantity}
                    onChange={(e) => setFormData({ ...formData, estimatedQuantity: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-[#6D1F2A] focus:bg-white text-base sm:text-xs"
                  >
                    <option value="6 to 25 pcs">6 to 25 pcs (Starter Boutique)</option>
                    <option value="25 to 50 pcs">25 to 50 pcs (Festive Stocking)</option>
                    <option value="50 to 100 pcs">50 to 100 pcs (Multi-Store / Bridal)</option>
                    <option value="100+ pcs">100+ pcs (Bulk / Wedding Favor Distribution)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 uppercase tracking-wider mb-1">
                  Specific Categories or Questions *
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="e.g. Please share price lists for Bridal Potlis and Kundan Clutches. Need delivery to Jaipur."
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-[#6D1F2A] focus:bg-white text-base sm:text-xs leading-relaxed"
                />
                {errors.message && <p className="text-red-700 mt-1">{errors.message}</p>}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-3.5 bg-[#6D1F2A] hover:bg-[#52161F] text-[#F8F5F0] rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-colors min-h-[44px]"
                >
                  <Send className="w-4 h-4 text-[#C8A96A]" />
                  {isSubmitting ? 'Formatting WhatsApp Message...' : 'Submit Wholesale Inquiry'}
                </button>

                <a
                  href={directWhatsAppFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-white border border-[#25D366] text-emerald-800 hover:bg-emerald-50 rounded-xl font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  Send via WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
