/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ShoppingBag, Sparkles } from 'lucide-react';
import { ClaseraLogo, PaisleyDivider } from '../components/PaisleyMotif.tsx';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-[#F8F5F0] px-4 py-16">
      <div className="max-w-lg w-full text-center space-y-6 bg-white p-8 sm:p-12 rounded-3xl border border-[#C8A96A]/30 shadow-xl">
        <ClaseraLogo size="md" />

        <div className="py-2">
          <span className="text-6xl sm:text-7xl font-bold font-serif-luxury text-[#6D1F2A] block tracking-wider">
            404
          </span>
          <h1 className="text-xl sm:text-2xl font-bold font-serif-luxury text-[#1C1C1C] mt-2">
            Lost in the Lanes of Udaipur
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
            The page or royal bag design you are searching for might have been moved or archived. Let us guide you back to our flagship collection.
          </p>
        </div>

        <PaisleyDivider className="my-2" />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 bg-[#6D1F2A] hover:bg-[#52161F] text-[#F8F5F0] rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-md"
          >
            <Home className="w-4 h-4 text-[#C8A96A]" />
            Return Home
          </Link>
          <Link
            to="/collection"
            className="w-full sm:w-auto px-6 py-3 bg-[#F1EDE4] hover:bg-[#DEC28C]/30 text-[#1C1C1C] rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-[#C8A96A]/40"
          >
            <ShoppingBag className="w-4 h-4 text-[#6D1F2A]" />
            Explore Handbags
          </Link>
        </div>
      </div>
    </div>
  );
};
