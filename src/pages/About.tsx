/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, MapPin, Star, ShieldCheck, Heart, Award, ArrowRight, MessageCircle, Quote, History, Compass, CheckCircle2 } from 'lucide-react';
import { PaisleyDivider, GoogleGMark, ToranCrest } from '../components/PaisleyMotif.tsx';
import { REVIEWS } from '../data/reviews.ts';
import { SITE_CONFIG } from '../data/site.ts';
import { Link } from 'react-router-dom';

const CRAFTSMANSHIP_IMG = '/src/assets/images/craftsmanship_zari_thikri_1793966531773.jpg';
const HAVELI_COURTYARD_IMG = '/src/assets/images/palace_haveli_courtyard_1793966532451.jpg';

const CRAFTS = [
  {
    id: 'thikri',
    name: 'Thikri Mirror Work',
    subtitle: 'Mewari Glass Inlay Craft',
    description:
      'Originating in the royal palaces of Rajasthan, Thikri involves hand-cutting tiny pieces of mirrored glass into precise diamond and floral shapes, set onto rich silk textiles to capture and reflect light.',
    details: 'Each piece takes 12 to 18 hours of hand-setting by skilled Udaipur artisans.'
  },
  {
    id: 'zardozi',
    name: 'Zari & Zardozi Needlework',
    subtitle: 'Royal Mughal & Rajput Metallic Thread',
    description:
      'Zardozi is the regal art of sewing heavy three-dimensional metallic bullion and French coils onto velvet and brocade. Originally commissioned for royal court attire, our bridal potlis carry this living heritage.',
    details: 'Utilizes high-luster metallic threads, seed pearls, and reinforced silk linings.'
  },
  {
    id: 'kundan',
    name: 'Kundan & Polki Setting',
    subtitle: 'Gemstone Clutches & Minaudières',
    description:
      'Kundan is one of India’s oldest jewellery techniques, where foil-backed glass stones and uncut Polki crystals are set into solid brass frameworks, transforming evening clutch bags into royal heirlooms.',
    details: 'Mounted on heavy-gauge brass alloys with antique gold electroplating.'
  },
  {
    id: 'banjara',
    name: 'Banjara Tribal Quilting',
    subtitle: 'Vintage Coins & Handloom Patchwork',
    description:
      'Passed down through generations of nomadic craftswomen, Banjara quilting uses vintage handloom fabrics, cowrie shells, antique coins, and dense mirror cross-stitching for rich tactile character.',
    details: 'Upcycled vintage textiles celebrating vibrant Indian tribal folklore.'
  }
];

export const About: React.FC = () => {
  const [activeCraft, setActiveCraft] = useState(CRAFTS[0].id);
  const [showTranslations, setShowTranslations] = useState<Record<number, boolean>>({});

  const toggleTranslation = (id: number) => {
    setShowTranslations((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const selectedCraft = CRAFTS.find((c) => c.id === activeCraft) || CRAFTS[0];

  return (
    <div className="bg-[#F8F5F0] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ========================================================= */}
        {/* HERO SECTION: THE STORY BEHIND CLASERA                    */}
        {/* ========================================================= */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6D1F2A]/10 text-[#6D1F2A] text-xs font-semibold uppercase tracking-[0.2em] mb-4 border border-[#6D1F2A]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" /> The Story Behind CLASERA
          </div>
          
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-serif-luxury text-[#6D1F2A] leading-tight">
            A Legacy That Began Generations Ago. <br className="hidden sm:inline" />
            <span className="italic font-normal text-[#C8A96A]">A Vision That Looks Beyond.</span>
          </h1>

          <p className="mt-4 text-stone-700 text-sm sm:text-base leading-relaxed font-light max-w-2xl mx-auto">
            &ldquo;My name is Ibrahim, and CLASERA is a vision born from a legacy of business, creativity, and the desire to build something of my own.&rdquo;
          </p>

          <PaisleyDivider className="my-6" />
        </div>

        {/* ========================================================= */}
        {/* FOUNDER'S OPENING LETTER & UDAIPUR HAVELI ROOTS          */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20 bg-white p-8 sm:p-12 lg:p-14 rounded-3xl border border-[#C8A96A]/40 shadow-sm relative overflow-hidden">
          {/* Subtle Toran Watermark in Background */}
          <div className="absolute -top-12 -right-12 opacity-5 pointer-events-none">
            <ToranCrest width={280} height={140} color="#6D1F2A" />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#C8A96A] font-bold">
              <Quote className="w-4 h-4 text-[#C8A96A]" />
              <span>A Personal Note from the Founder</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold font-serif-luxury text-[#1C1C1C] leading-snug">
              From an Umbrella Trade to Udaipur&apos;s Leading Handbag Houses
            </h2>

            <div className="space-y-4 text-stone-700 text-sm sm:text-base leading-relaxed font-light">
              <p>
                Our family&apos;s journey in business began with my grandfather, who started with the umbrella trade. That entrepreneurial spirit continued with my father and uncle, who entered the handbag business and gradually built a strong presence in Udaipur.
              </p>
              <p>
                Over the years, their dedication and hard work transformed the business into one of the city&apos;s leading handbag wholesale operations, alongside a retail presence through multiple showrooms.
              </p>
              <p className="font-serif italic text-base text-[#6D1F2A] font-medium pt-1">
                &ldquo;Growing up around this business, I naturally became connected to the world of bags, fashion, and entrepreneurship.&rdquo;
              </p>
            </div>

            <div className="pt-2 flex items-center gap-3 text-xs font-semibold text-[#6D1F2A]">
              <MapPin className="w-4 h-4 text-[#C8A96A] shrink-0" />
              <span>72, Inside Hatipole, Udaipur, Rajasthan 313001</span>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-[#C8A96A]/50 aspect-[4/3] relative">
              <img
                src={HAVELI_COURTYARD_IMG}
                alt="Historic Udaipur Haveli & Market Roots"
                width={600}
                height={450}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-5">
                <div className="text-white">
                  <p className="text-xs uppercase tracking-widest text-[#C8A96A] font-bold">Generational Seat</p>
                  <p className="text-xs text-stone-200">Udaipur, Rajasthan · Wholesale & Retail Legacy</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* THE JOURNEY: 3 CHAPTERS OF VISION & CRAFTSMANSHIP         */}
        {/* ========================================================= */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A96A] font-bold block mb-2">
              The Evolution of CLASERA
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif-luxury text-[#6D1F2A]">
              Three Generations. One Enduring Vision.
            </h2>
            <PaisleyDivider className="my-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Chapter 1 */}
            <div className="bg-white p-8 rounded-3xl border border-[#C8A96A]/35 shadow-xs flex flex-col justify-between relative group hover:border-[#C8A96A] transition-all duration-300">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#6D1F2A]/10 text-[#6D1F2A] flex items-center justify-center mb-6 border border-[#6D1F2A]/20">
                  <History className="w-6 h-6 text-[#C8A96A]" />
                </div>
                <span className="text-xs uppercase tracking-widest text-[#C8A96A] font-bold block mb-1">
                  Chapter I
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif-luxury text-[#1C1C1C] mb-4">
                  The Generational Legacy
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                  From my grandfather&apos;s humble umbrella trade to my father and uncle building one of Udaipur&apos;s foremost handbag wholesale networks and multiple showrooms, trade and craftsmanship became second nature in our household.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-100 text-xs font-semibold text-[#6D1F2A]">
                Udaipur Wholesale & Retail Heritage
              </div>
            </div>

            {/* Chapter 2 */}
            <div className="bg-white p-8 rounded-3xl border border-[#C8A96A]/35 shadow-xs flex flex-col justify-between relative group hover:border-[#C8A96A] transition-all duration-300">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#6D1F2A]/10 text-[#6D1F2A] flex items-center justify-center mb-6 border border-[#6D1F2A]/20">
                  <Compass className="w-6 h-6 text-[#C8A96A]" />
                </div>
                <span className="text-xs uppercase tracking-widest text-[#C8A96A] font-bold block mb-1">
                  Chapter II
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif-luxury text-[#1C1C1C] mb-4">
                  A New Generation, A Different Vision
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                  After completing my 12th grade, I realised my ambitions were rooted in business, creativity, designing, web development, and digital marketing. Rather than a conventional path, I chose entrepreneurship to take generations of experience and infuse it with modern design and fresh ideas.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-100 text-xs font-semibold text-[#6D1F2A]">
                Modern Creative Entrepreneurship
              </div>
            </div>

            {/* Chapter 3 */}
            <div className="bg-white p-8 rounded-3xl border border-[#C8A96A]/35 shadow-xs flex flex-col justify-between relative group hover:border-[#C8A96A] transition-all duration-300">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#6D1F2A]/10 text-[#6D1F2A] flex items-center justify-center mb-6 border border-[#6D1F2A]/20">
                  <Sparkles className="w-6 h-6 text-[#C8A96A]" />
                </div>
                <span className="text-xs uppercase tracking-widest text-[#C8A96A] font-bold block mb-1">
                  Chapter III
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif-luxury text-[#1C1C1C] mb-4">
                  The Birth of CLASERA
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                  CLASERA was founded with a clear ambition: to bring the beauty of Indian traditional culture into modern fashion. Inspired by Rajasthan&apos;s royal heritage and intricate artistry, we design bags that connect cultural roots with the preferences of today&apos;s women.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-100 text-xs font-semibold text-[#6D1F2A]">
                Traditional Meets Elegance
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* LOOKING BEYOND TODAY — FOUNDER PROCLAMATION & SIGN-OFF    */}
        {/* ========================================================= */}
        <div className="mb-24 bg-[#6D1F2A] text-[#F8F5F0] rounded-3xl p-8 sm:p-14 lg:p-16 border-2 border-[#C8A96A] shadow-2xl relative overflow-hidden">
          {/* Subtle decorative glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8A96A]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-4xl mx-auto relative z-10 text-center space-y-6">
            <span className="text-xs uppercase tracking-[0.35em] text-[#C8A96A] font-bold block">
              Looking Beyond Today
            </span>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold font-serif-luxury leading-tight text-[#F8F5F0]">
              &ldquo;Some businesses begin with an idea. <br className="hidden sm:inline" />
              <span className="italic font-normal text-[#C8A96A]">Some visions begin with a legacy.&rdquo;</span>
            </h2>

            <div className="max-w-2xl mx-auto space-y-4 text-stone-200 text-xs sm:text-sm sm:leading-relaxed font-light pt-2">
              <p>
                CLASERA is still a journey in progress. My ambition is to build a recognised Indian brand that celebrates traditional artistry while embracing modern design and contemporary fashion.
              </p>
              <p>
                I want CLASERA to reach beyond boundaries, introduce the beauty of Indian heritage to more people, and create something meaningful for the generations ahead.
              </p>
              <p className="text-sm sm:text-base text-[#F8F5F0] font-serif italic pt-2">
                For me, a handbag is more than just an accessory. It can represent personality, creativity, tradition, and individual style. That belief became the foundation of CLASERA.
              </p>
            </div>

            <div className="pt-6">
              <PaisleyDivider className="my-4 opacity-50" />
            </div>

            {/* Official Sign-Off Block */}
            <div className="pt-2 flex flex-col items-center">
              <p className="font-serif-luxury font-bold text-lg sm:text-xl text-[#F8F5F0] tracking-wider uppercase">
                CLASERA — Traditional Meets Elegance.
              </p>
              <p className="text-xs uppercase tracking-[0.25em] text-[#C8A96A] mt-1 font-medium italic">
                Rooted in Heritage. Designed for Tomorrow.
              </p>

              <div className="mt-6 flex flex-col items-center">
                <div className="w-16 h-[1px] bg-[#C8A96A]/50 mb-3" />
                <span className="font-serif-luxury text-xl sm:text-2xl text-[#C8A96A] font-bold tracking-wide">
                  — Ibrahim
                </span>
                <span className="text-[11px] uppercase tracking-widest text-stone-300 mt-0.5">
                  Founder, CLASERA BAGS
                </span>
              </div>
            </div>

            {/* Direct WhatsApp Concierge CTA */}
            <div className="pt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/collection"
                className="px-8 py-3.5 bg-[#C8A96A] hover:bg-[#DEC28C] text-[#1C1C1C] rounded-full font-bold text-xs uppercase tracking-[0.2em] shadow-lg transition-all"
              >
                Explore the Collection
              </Link>
              <a
                href={SITE_CONFIG.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-transparent hover:bg-white/10 text-[#F8F5F0] border border-[#C8A96A] rounded-full font-semibold text-xs uppercase tracking-wider transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Chat with Ibrahim on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* INTERACTIVE ARTISAN CRAFTSMANSHIP TABS                    */}
        {/* ========================================================= */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A96A] font-bold block mb-2">
              Udaipur Karigari
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif-luxury text-[#6D1F2A]">
              Artisan Craftsmanship & Techniques
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-stone-600">
              The four living heritage disciplines honoring generations of Mewari craft.
            </p>
          </div>

          {/* Tabs header */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {CRAFTS.map((craft) => (
              <button
                key={craft.id}
                type="button"
                onClick={() => setActiveCraft(craft.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  activeCraft === craft.id
                    ? 'bg-[#6D1F2A] text-[#F8F5F0] shadow-md border border-[#C8A96A]'
                    : 'bg-white text-stone-700 border border-stone-200 hover:border-[#C8A96A]'
                }`}
              >
                {craft.name}
              </button>
            ))}
          </div>

          {/* Active Craft Spotlight Card with Image */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#C8A96A]/40 shadow-lg max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 rounded-2xl overflow-hidden aspect-square border border-[#C8A96A]/30">
                <img
                  src={CRAFTSMANSHIP_IMG}
                  alt={selectedCraft.name}
                  width={360}
                  height={360}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-7 space-y-4">
                <span className="text-xs uppercase tracking-widest text-[#C8A96A] font-bold">
                  {selectedCraft.subtitle}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-serif-luxury text-[#6D1F2A]">
                  {selectedCraft.name}
                </h3>
                <p className="text-stone-700 text-sm leading-relaxed font-light">
                  {selectedCraft.description}
                </p>
                <div className="pt-4 border-t border-[#C8A96A]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-stone-500">
                  <span className="italic font-medium text-stone-800">{selectedCraft.details}</span>
                  <Link
                    to="/collection"
                    className="text-[#6D1F2A] font-bold hover:underline flex items-center gap-1"
                  >
                    View Handbags <ArrowRight className="w-3.5 h-3.5 text-[#C8A96A]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* GUIDING PRINCIPLES: PILLARS OF OUR HERITAGE              */}
        {/* ========================================================= */}
        <div className="mb-24 bg-[#FAF8F5] p-8 sm:p-12 rounded-3xl border border-[#C8A96A]/40">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif-luxury text-[#6D1F2A]">
              Our Guiding Values
            </h2>
            <p className="text-xs text-stone-600 mt-1">Honoring family legacy, artisans, and women everywhere</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-2xl border border-[#C8A96A]/30">
              <span className="text-[#C8A96A] font-bold text-lg block mb-2">01. Generational Integrity</span>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Carrying forward our family&apos;s decades-long commitment to honest commerce, wholesale quality, and handcrafted distinction.
              </p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-[#C8A96A]/30">
              <span className="text-[#C8A96A] font-bold text-lg block mb-2">02. Modern Aesthetic Harmony</span>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Blending traditional Rajasthani zari, mirror, and Kundan craft with functional silhouettes tailored for the contemporary Indian woman.
              </p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-[#C8A96A]/30">
              <span className="text-[#C8A96A] font-bold text-lg block mb-2">03. Pan-India Accessibility</span>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Bringing authentic Udaipur luxury directly from our workshop to homes across India with personalized concierge support.
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* REVIEWS & VISITOR TESTIMONIALS                            */}
        {/* ========================================================= */}
        <div className="mb-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            {SITE_CONFIG.googleRating && SITE_CONFIG.googleReviewCount && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#C8A96A]/40 shadow-xs mb-3">
                <GoogleGMark className="w-4 h-4" />
                <span className="text-xs font-semibold text-[#1C1C1C]">
                  Rated {SITE_CONFIG.googleRating}★ on Google · {SITE_CONFIG.googleReviewCount} reviews
                </span>
              </div>
            )}
            <h2 className="text-3xl sm:text-4xl font-bold font-serif-luxury text-[#6D1F2A]">
              Customer Experiences
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-stone-600">
              Direct reviews from patrons who have experienced our Udaipur workshop and creations.
            </p>
            <PaisleyDivider className="my-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((review) => {
              const isTranslated = !!showTranslations[review.id];
              return (
                <div
                  key={review.id}
                  className="bg-white p-6 sm:p-8 rounded-3xl border border-[#C8A96A]/35 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    {/* 5 Stars */}
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#C8A96A] text-[#C8A96A]" />
                      ))}
                    </div>

                    {/* Text */}
                    <p className="text-xs sm:text-sm text-stone-800 font-serif italic leading-relaxed whitespace-pre-line">
                      &ldquo;
                      {isTranslated && review.englishTranslation
                        ? review.englishTranslation
                        : review.text}
                      &rdquo;
                    </p>

                    {/* Toggle if Hindi review */}
                    {review.englishTranslation && (
                      <button
                        type="button"
                        onClick={() => toggleTranslation(review.id)}
                        className="mt-3 text-xs font-bold text-[#6D1F2A] hover:underline block cursor-pointer"
                      >
                        {isTranslated ? 'See Original Hindi / Hinglish' : 'See English Translation'}
                      </button>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#1C1C1C]">{review.author}</p>
                      <span className="text-[10px] text-stone-500 font-medium">Google Review</span>
                    </div>
                    <GoogleGMark className="w-4 h-4" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Optional external Google reviews link */}
          {SITE_CONFIG.googleReviewsUrl && (
            <div className="text-center mt-8">
              <a
                href={SITE_CONFIG.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-white border border-[#C8A96A]/40 rounded-full text-xs font-semibold text-[#1C1C1C] hover:text-[#6D1F2A] shadow-xs"
              >
                <GoogleGMark className="w-4 h-4" /> See all reviews on Google
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
