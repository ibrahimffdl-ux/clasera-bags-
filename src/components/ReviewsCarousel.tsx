/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { REVIEWS } from '../data/reviews.ts';
import { SITE_CONFIG } from '../data/site.ts';
import { GoogleGMark, PaisleyDivider } from './PaisleyMotif.tsx';

export const ReviewsCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showTranslations, setShowTranslations] = useState<Record<number, boolean>>({});
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const toggleTranslation = (id: number) => {
    setShowTranslations((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  // Auto-slide every 6 seconds, pauses on hover
  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  const currentReview = REVIEWS[activeIndex];
  const isTranslated = !!showTranslations[currentReview.id];

  return (
    <section className="py-20 bg-[#F1EDE4]/60 relative overflow-hidden" aria-label="Customer Reviews">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Factual Google Badge if both constants are explicitly provided */}
        {SITE_CONFIG.googleRating && SITE_CONFIG.googleReviewCount && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#C8A96A]/40 shadow-xs mb-4">
            <GoogleGMark className="w-4 h-4" />
            <span className="text-xs font-semibold text-[#1C1C1C]">
              Rated {SITE_CONFIG.googleRating}★ on Google · {SITE_CONFIG.googleReviewCount} reviews
            </span>
          </div>
        )}

        <h2 className="text-3xl sm:text-4xl font-bold font-serif-luxury text-[#6D1F2A]">
          Loved by Our Customers
        </h2>
        <p className="mt-2 text-xs tracking-widest uppercase text-[#C8A96A] font-semibold">
          Authentic Experiences from Hatipole, Udaipur
        </p>
        <PaisleyDivider className="my-5" />

        {/* Carousel Card */}
        <div
          className="relative bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-[#C8A96A]/30 mt-6 transition-all duration-300"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* 5 Gold Stars */}
          <div className="flex items-center justify-center gap-1 mb-4" aria-label="5 out of 5 stars">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#C8A96A] text-[#C8A96A]" />
            ))}
          </div>

          {/* Review Text */}
          <blockquote className="min-h-[110px] flex flex-col justify-center">
            <p className="text-base sm:text-lg text-stone-800 font-serif leading-relaxed italic">
              &ldquo;
              {isTranslated && currentReview.englishTranslation
                ? currentReview.englishTranslation
                : currentReview.text}
              &rdquo;
            </p>
          </blockquote>

          {/* Hindi-English Translation Toggle */}
          {currentReview.englishTranslation && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => toggleTranslation(currentReview.id)}
                className="text-xs font-semibold text-[#6D1F2A] hover:underline bg-[#F8F5F0] px-3 py-1 rounded-full border border-[#C8A96A]/30"
              >
                {isTranslated ? 'See Original Hindi / Hinglish' : 'See English Translation'}
              </button>
            </div>
          )}

          {/* Reviewer & Google attribution */}
          <div className="mt-6 pt-5 border-t border-[#C8A96A]/20 flex items-center justify-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#F1EDE4] border border-[#C8A96A]/30 flex items-center justify-center">
              <GoogleGMark className="w-4 h-4" />
            </div>
            <div className="text-left">
              <cite className="font-bold text-sm text-[#1C1C1C] not-italic block">
                {currentReview.author}
              </cite>
              <span className="text-[11px] text-stone-500 font-medium">Google Review</span>
            </div>
          </div>

          {/* Carousel Arrows */}
          <button
            type="button"
            onClick={prevSlide}
            className="absolute left-3 sm:-left-5 top-1/2 -translate-y-1/2 w-11 h-11 bg-white border border-[#C8A96A]/40 rounded-full shadow-md flex items-center justify-center text-stone-700 hover:text-[#6D1F2A] hover:border-[#6D1F2A] transition-all min-w-[44px] min-h-[44px]"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            className="absolute right-3 sm:-right-5 top-1/2 -translate-y-1/2 w-11 h-11 bg-white border border-[#C8A96A]/40 rounded-full shadow-md flex items-center justify-center text-stone-700 hover:text-[#6D1F2A] hover:border-[#6D1F2A] transition-all min-w-[44px] min-h-[44px]"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {REVIEWS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 min-w-[20px] min-h-[20px] flex items-center justify-center ${
                activeIndex === idx ? 'w-8 bg-[#6D1F2A]' : 'w-2 bg-stone-300 hover:bg-stone-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Optional Google Reviews External Link (Hidden if empty) */}
        {SITE_CONFIG.googleReviewsUrl && (
          <div className="mt-8">
            <a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#C8A96A]/40 rounded-full text-xs font-semibold text-[#1C1C1C] hover:text-[#6D1F2A] hover:border-[#6D1F2A] shadow-xs transition-colors"
            >
              <GoogleGMark className="w-3.5 h-3.5" />
              See all reviews on Google <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
