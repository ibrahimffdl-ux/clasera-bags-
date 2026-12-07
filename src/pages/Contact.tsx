/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Instagram,
  Send,
  CheckCircle2,
  Clock,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { PaisleyDivider } from '../components/PaisleyMotif.tsx';
import { submitContactInquiry, validateIndianPhone } from '../lib/submit.ts';
import { SITE_CONFIG } from '../data/site.ts';
import { ContactFormInput } from '../types.ts';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: '',
    phone: '',
    email: '',
    enquiryType: 'Retail',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name.';
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (!validateIndianPhone(formData.phone)) {
      errs.phone = 'Enter a valid 10-digit Indian phone (starts with 6-9).';
    }
    if (!formData.message.trim()) errs.message = 'Please enter your message.';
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
      `*📩 NEW INQUIRY — CLASERA BAGS*`,
      `*Name:* ${formData.name.trim()}`,
      `*Phone:* ${formData.phone.trim()}`,
      formData.email ? `*Email:* ${formData.email.trim()}` : null,
      `*Enquiry Type:* ${formData.enquiryType}`,
      `*Message:* ${formData.message.trim()}`
    ].filter(Boolean).join('\n');

    const whatsappUrl = `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
    setSubmittedWhatsAppUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const directWhatsAppFallbackUrl = `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(
    `*📩 DIRECT INQUIRY — CLASERA BAGS*\n*Name:* ${formData.name || 'Visitor'}\n*Phone:* ${formData.phone || ''}\n*Type:* ${formData.enquiryType}\n*Message:* ${formData.message || 'Hello, I have a query regarding CLASERA handbags.'}`
  )}`;

  return (
    <div className="bg-[#F8F5F0] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6D1F2A]/10 text-[#6D1F2A] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" /> Connect With Us
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif-luxury text-[#6D1F2A]">
            Visit or Message Our Workshop
          </h1>
          <p className="mt-3 text-stone-700 text-sm sm:text-base leading-relaxed">
            Whether inquiring about a bespoke bridal potli, placing a wholesale order, or visiting our shop in Hatipole, we are pleased to assist you.
          </p>
          <PaisleyDivider className="my-5" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Contact Details & Info Card (Left) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-[#C8A96A]/30 shadow-sm space-y-6">
              <h2 className="text-xl font-bold font-serif-luxury text-[#6D1F2A]">
                Shop & Artisan Studio
              </h2>

              <div className="space-y-4 text-xs sm:text-sm text-stone-700">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F1EDE4] flex items-center justify-center shrink-0 text-[#6D1F2A]">
                    <MapPin className="w-4 h-4 text-[#C8A96A]" />
                  </div>
                  <div>
                    <strong className="block text-stone-900 font-sans">Physical Address</strong>
                    <span>72, Inside Hatipole, Udaipur, Rajasthan 313001, India</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F1EDE4] flex items-center justify-center shrink-0 text-[#6D1F2A]">
                    <Phone className="w-4 h-4 text-[#C8A96A]" />
                  </div>
                  <div>
                    <strong className="block text-stone-900 font-sans">Phone Call</strong>
                    <a href={`tel:${SITE_CONFIG.phoneCall}`} className="hover:text-[#6D1F2A] transition-colors">
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 text-emerald-700">
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  </div>
                  <div>
                    <strong className="block text-stone-900 font-sans">WhatsApp Chat</strong>
                    <a
                      href={SITE_CONFIG.whatsappBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:underline font-medium"
                    >
                      {SITE_CONFIG.phoneDisplay} (Instant Concierge)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F1EDE4] flex items-center justify-center shrink-0 text-[#6D1F2A]">
                    <Instagram className="w-4 h-4 text-[#C8A96A]" />
                  </div>
                  <div>
                    <strong className="block text-stone-900 font-sans">Instagram Official</strong>
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#6D1F2A] transition-colors"
                    >
                      {SITE_CONFIG.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F1EDE4] flex items-center justify-center shrink-0 text-[#6D1F2A]">
                    <Clock className="w-4 h-4 text-[#C8A96A]" />
                  </div>
                  <div>
                    <strong className="block text-stone-900 font-sans">Shop Hours</strong>
                    <span>Open 7 Days a Week: 10:30 AM – 8:30 PM IST</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100">
                <a
                  href={SITE_CONFIG.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> Start WhatsApp Chat
                </a>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form (Right) */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-[#C8A96A]/30 shadow-sm">
            <h2 className="text-xl font-bold font-serif-luxury text-[#6D1F2A] mb-1">
              Send an Inquiry
            </h2>
            <p className="text-xs text-stone-500 mb-6">
              Fill the details below. Upon submission, this formats your inquiry directly into WhatsApp.
            </p>

            {submittedWhatsAppUrl ? (
              <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-emerald-900 font-serif-luxury">
                  Inquiry Formatted!
                </h3>
                <p className="text-xs text-emerald-800 max-w-sm mx-auto">
                  Click below if WhatsApp did not open automatically on your device.
                </p>
                <a
                  href={submittedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md"
                >
                  <MessageCircle className="w-4 h-4" /> Open WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                {errors.form && (
                  <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs">{errors.form}</div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-stone-700 uppercase tracking-wider mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Meera Rathore"
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-[#6D1F2A] focus:bg-white text-base sm:text-xs"
                    />
                    {errors.name && <p className="text-red-700 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 uppercase tracking-wider mb-1">
                      WhatsApp Phone *
                    </label>
                    <input
                      type="tel"
                      maxLength={10}
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })
                      }
                      placeholder="10-digit phone (starts with 6-9)"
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
                      placeholder="name@domain.com"
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-[#6D1F2A] focus:bg-white text-base sm:text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 uppercase tracking-wider mb-1">
                      Enquiry Nature *
                    </label>
                    <select
                      value={formData.enquiryType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          enquiryType: e.target.value as 'Retail' | 'Wholesale' | 'Custom order'
                        })
                      }
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-[#6D1F2A] focus:bg-white text-base sm:text-xs"
                    >
                      <option value="Retail">Retail Purchase Inquiry</option>
                      <option value="Wholesale">Wholesale & B2B (MOQ 6 pcs)</option>
                      <option value="Custom order">Custom Bridal Bag Order</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about the bag design, occasion date, or wholesale requirements you need..."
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
                    {isSubmitting ? 'Opening WhatsApp...' : 'Submit Inquiry'}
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

        {/* Embedded Google Map Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#C8A96A]/30 shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-bold font-serif-luxury text-[#6D1F2A]">
                Locate CLASERA Inside Hatipole, Udaipur
              </h2>
              <p className="text-xs text-stone-500">
                72, Inside Hatipole, Udaipur, Rajasthan 313001
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=72+Hatipole+Udaipur+Rajasthan+313001"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F1EDE4] text-[#6D1F2A] rounded-full text-xs font-semibold hover:bg-[#DEC28C]/30 transition-colors"
            >
              Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-stone-200">
            <iframe
              title="CLASERA BAGS Location — 72 Hatipole Udaipur"
              src="https://maps.google.com/maps?q=72+Hatipole+Udaipur+Rajasthan+313001&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
