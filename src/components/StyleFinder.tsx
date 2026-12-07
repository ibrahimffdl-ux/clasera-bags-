/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, ArrowRight, RotateCcw, Check } from 'lucide-react';
import { PRODUCTS, ProductWithCategories } from '../data/products.ts';
import { ProductCard } from './ProductCard.tsx';
import { PaisleyDivider } from './PaisleyMotif.tsx';

const OCCASIONS = [
  { id: 'Wedding & Bridal', label: 'Wedding & Bridal', icon: '👑', desc: 'Regal Zardozi potlis, mirror totes & clutches' },
  { id: 'Festivals & Puja', label: 'Festivals & Puja', icon: '🪔', desc: 'Gota Patti, Banjara embroidery & brocades' },
  { id: 'Cocktail & Party', label: 'Cocktail & Party', icon: '✨', desc: 'Kundan crystal minaudières & evening clutches' },
  { id: 'Work & Everyday', label: 'Work & Everyday', icon: '💼', desc: 'Structured totes, satchels & everyday slings' }
];

const VIBES = [
  { id: 'Royal Heritage', label: 'Royal Heritage', desc: 'Intricate Mewari craft, mirror work & antique finishes' },
  { id: 'Festive Glam', label: 'Festive Glam', desc: 'Shimmering metallic gold, crystals & bold glamour' },
  { id: 'Everyday Regal', label: 'Everyday Regal', desc: 'Handloom comfort with handcrafted tribal touches' },
  { id: 'Modern Chic', label: 'Modern Chic', desc: 'Clean architectural lines with understated luxury' }
];

export const StyleFinder: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedOccasion, setSelectedOccasion] = useState<string>('');
  const [selectedVibe, setSelectedVibe] = useState<string>('');

  const matches = PRODUCTS.filter((p: ProductWithCategories) => {
    const matchOccasion = !selectedOccasion || p.occasion === selectedOccasion;
    const matchVibe = !selectedVibe || p.styleVibe === selectedVibe;
    return matchOccasion && matchVibe;
  });

  // Fallback to occasion matches if none match both
  const displayProducts = matches.length > 0 ? matches : PRODUCTS.filter(p => p.occasion === selectedOccasion);

  const resetQuiz = () => {
    setSelectedOccasion('');
    setSelectedVibe('');
    setStep(1);
  };

  return (
    <section className={`bg-[#F8F5F0] border-y border-[#C8A96A]/20 ${compact ? 'py-6' : 'py-20'}`} aria-label="Style Finder Quiz">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6D1F2A]/10 text-[#6D1F2A] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" /> Handbag Matchmaker
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif-luxury text-[#6D1F2A]">
            Discover Your Signature Clasera Bag
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-600">
            Tell us your occasion and aesthetic vibe, and we will curate the perfect handcrafted match.
          </p>
          <PaisleyDivider className="my-4" />
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              step === 1 ? 'bg-[#6D1F2A] text-[#F8F5F0] border-[#6D1F2A]' : 'bg-white text-stone-500 border-stone-200'
            }`}
          >
            <span>1. Occasion</span>
            {selectedOccasion && <Check className="w-3 h-3 text-[#C8A96A]" />}
          </div>
          <span className="text-stone-300">→</span>
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              step === 2 ? 'bg-[#6D1F2A] text-[#F8F5F0] border-[#6D1F2A]' : 'bg-white text-stone-500 border-stone-200'
            }`}
          >
            <span>2. Aesthetic Vibe</span>
            {selectedVibe && <Check className="w-3 h-3 text-[#C8A96A]" />}
          </div>
          <span className="text-stone-300">→</span>
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              step === 3 ? 'bg-[#6D1F2A] text-[#F8F5F0] border-[#6D1F2A]' : 'bg-white text-stone-500 border-stone-200'
            }`}
          >
            <span>3. Matches</span>
          </div>
        </div>

        {/* Step 1: Occasion Selection */}
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {OCCASIONS.map((occ) => (
              <button
                key={occ.id}
                type="button"
                onClick={() => {
                  setSelectedOccasion(occ.id);
                  setStep(2);
                }}
                className={`p-6 rounded-2xl text-left bg-white border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                  selectedOccasion === occ.id
                    ? 'border-[#6D1F2A] ring-2 ring-[#6D1F2A]/20'
                    : 'border-[#C8A96A]/30 hover:border-[#6D1F2A]'
                }`}
              >
                <span className="text-3xl mb-3 block">{occ.icon}</span>
                <h3 className="font-serif-luxury font-bold text-lg text-[#1C1C1C] mb-1">
                  {occ.label}
                </h3>
                <p className="text-xs text-stone-500 leading-relaxed">{occ.desc}</p>
                <div className="mt-4 text-xs font-semibold text-[#6D1F2A] flex items-center gap-1">
                  Select <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Vibe Selection */}
        {step === 2 && (
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VIBES.map((vibe) => (
                <button
                  key={vibe.id}
                  type="button"
                  onClick={() => {
                    setSelectedVibe(vibe.id);
                    setStep(3);
                  }}
                  className={`p-6 rounded-2xl text-left bg-white border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                    selectedVibe === vibe.id
                      ? 'border-[#6D1F2A] ring-2 ring-[#6D1F2A]/20'
                      : 'border-[#C8A96A]/30 hover:border-[#6D1F2A]'
                  }`}
                >
                  <h3 className="font-serif-luxury font-bold text-lg text-[#6D1F2A] mb-1">
                    {vibe.label}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{vibe.desc}</p>
                  <div className="mt-4 text-xs font-semibold text-[#C8A96A] flex items-center gap-1">
                    See Matches <ArrowRight className="w-3 h-3" />
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs text-stone-500 hover:text-[#6D1F2A] underline"
              >
                ← Back to Occasions
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Curated Results */}
        {step === 3 && (
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 sm:p-6 rounded-2xl border border-[#C8A96A]/30 shadow-xs">
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-wider">Your Curated Selections for:</p>
                <h3 className="text-lg font-bold font-serif-luxury text-[#6D1F2A]">
                  {selectedOccasion} · {selectedVibe}
                </h3>
              </div>
              <button
                type="button"
                onClick={resetQuiz}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F1EDE4] hover:bg-[#DEC28C]/30 text-xs font-semibold text-[#6D1F2A] rounded-full transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Start Over
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
