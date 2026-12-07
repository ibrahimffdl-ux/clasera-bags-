/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Instagram, ArrowUpRight, MessageCircle, Clock, ShieldCheck } from 'lucide-react';
import { ClaseraLogo, PaisleyDivider } from './PaisleyMotif.tsx';
import { SITE_CONFIG } from '../data/site.ts';
import { CATEGORIES } from '../data/products.ts';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#6D1F2A] text-[#F8F5F0] border-t-2 border-[#C8A96A] pt-20 pb-24 md:pb-12 safe-pb relative overflow-hidden">
      {/* Decorative gold hairline borders and watermarks */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C8A96A] to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Brand Banner */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-14">
          <ClaseraLogo inverted size="lg" />
          <p className="mt-3 text-sm text-[#C8A96A] font-serif-luxury tracking-[0.25em] uppercase font-medium">
            {SITE_CONFIG.tagline}
          </p>
          <p className="mt-2 text-xs text-stone-200 max-w-md font-light leading-relaxed">
            A luxury Indian heritage fashion house born inside Hatipole, Udaipur. Handcrafted bridal potlis, mirror totes, and royal clutches celebrating generations of Rajasthani artistry.
          </p>
          <PaisleyDivider className="my-5 opacity-60" />
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-[#C8A96A]/30">
          {/* Col 1: Store & Customer Support */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8A96A] font-sans">
              Store & Workshop
            </h4>
            <div className="space-y-3 text-xs text-stone-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  72, Inside Hatipole,
                  <br />
                  Udaipur, Rajasthan 313001, India
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C8A96A] shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.phoneCall}`}
                  className="hover:text-[#C8A96A] transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={SITE_CONFIG.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C8A96A] transition-colors"
                >
                  WhatsApp: +91 63768 80554
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C8A96A] shrink-0" />
                <span>Shop Hours: 10:30 AM – 8:30 PM IST</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#C8A96A] shrink-0" />
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C8A96A] transition-colors"
                >
                  {SITE_CONFIG.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Handbag Categories */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8A96A] font-sans">
              Shop Categories
            </h4>
            <ul className="space-y-2 text-xs text-stone-200">
              {CATEGORIES.slice(0, 6).map((category) => (
                <li key={category}>
                  <Link
                    to={`/collection?category=${encodeURIComponent(category)}`}
                    className="hover:text-[#C8A96A] transition-colors block"
                  >
                    {category}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/collection"
                  className="text-[#C8A96A] hover:underline font-semibold inline-flex items-center gap-1 mt-1"
                >
                  Explore All 10 Categories <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8A96A] font-sans">
              Royal Flagship Links
            </h4>
            <ul className="space-y-2 text-xs text-stone-200">
              <li>
                <Link to="/" className="hover:text-[#C8A96A] transition-colors">
                  Home Palace Flagship
                </Link>
              </li>
              <li>
                <Link to="/collection" className="hover:text-[#C8A96A] transition-colors">
                  Bespoke Handbag Catalog
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C8A96A] transition-colors">
                  Our Story & Udaipur Roots
                </Link>
              </li>
              <li>
                <Link to="/wholesale" className="hover:text-[#C8A96A] transition-colors">
                  Wholesale & Boutiques (MOQ 6)
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C8A96A] transition-colors">
                  Contact & Store Directions
                </Link>
              </li>
              <li>
                <Link to="/policies" className="hover:text-[#C8A96A] transition-colors">
                  Shipping, Returns & Privacy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Wholesale & Pan-India Service */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8A96A] font-sans">
              Wholesale & Concierge
            </h4>
            <p className="text-xs text-stone-200 leading-relaxed font-light">
              We supply retail boutiques, bridal salons, and wedding gift curators across India with direct artisan pricing from our Udaipur workshop.
            </p>
            <div className="pt-2">
              <Link
                to="/wholesale"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C8A96A] hover:bg-[#DEC28C] text-[#1C1C1C] rounded-full text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
              >
                Wholesale Portal (MOQ 6) <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <p className="text-[11px] text-[#C8A96A]">
              Pan-India Express Delivery Directly From Our Hatipole Workshop
            </p>
          </div>
        </div>

        {/* Bottom Bar: Policies & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-300 gap-4">
          <p>© {new Date().getFullYear()} CLASERA BAGS. Handcrafted in Udaipur, Rajasthan. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/policies" className="hover:text-[#C8A96A] transition-colors">
              Shipping Policy
            </Link>
            <Link to="/policies" className="hover:text-[#C8A96A] transition-colors">
              Return Policy
            </Link>
            <Link to="/policies" className="hover:text-[#C8A96A] transition-colors">
              Privacy Policy
            </Link>
            <a
              href="https://maps.google.com/?q=72+Hatipole+Udaipur+Rajasthan+313001"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C8A96A] transition-colors flex items-center gap-1"
            >
              Google Maps <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
