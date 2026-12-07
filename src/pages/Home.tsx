/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Gem,
  ExternalLink,
  Instagram,
  CheckCircle2,
  Mail,
  Check,
  Crown,
  MessageCircle,
  Eye,
  Heart,
  Clock,
  Layers,
  Award
} from 'lucide-react';
import { SITE_CONFIG } from '../data/site.ts';
import { PRODUCTS } from '../data/products.ts';
import { ProductCard } from '../components/ProductCard.tsx';
import { ReviewsCarousel } from '../components/ReviewsCarousel.tsx';
import { StyleFinder } from '../components/StyleFinder.tsx';
import { ClaseraLogo, PaisleyDivider, PaisleyVine } from '../components/PaisleyMotif.tsx';
import { getProductImage } from '../data/images.ts';
import { useStore } from '../context/StoreContext.tsx';

// High-resolution generated luxury assets from Udaipur
const HERO_PALACE_IMG = '/src/assets/images/hero_rajasthan_palace_1793966532049.jpg';
const CRAFTSMANSHIP_IMG = '/src/assets/images/craftsmanship_zari_thikri_1793966531773.jpg';
const HAVELI_COURTYARD_IMG = '/src/assets/images/palace_haveli_courtyard_1793966532451.jpg';
const BRIDAL_EDITORIAL_IMG = '/src/assets/images/bridal_potli_editorial_1793974293602.jpg';
const MIRROR_TOTE_IMG = '/src/assets/images/mirror_tote_sandstone_1793974295185.jpg';
const KUNDAN_CLUTCH_IMG = '/src/assets/images/kundan_clutch_velvet_1793974297252.jpg';
const HAVELI_SLING_IMG = '/src/assets/images/haveli_sling_lifestyle_1793974295314.jpg';

export const Home: React.FC = () => {
  const [bestsellerFilter, setBestsellerFilter] = useState<'all' | 'bridal' | 'mirror' | 'kundan' | 'slings'>('all');
  const [craftTab, setCraftTab] = useState<'thikri' | 'zardozi' | 'kundan'>('thikri');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // Curated collections for the Mewar Edit
  const curatedCollections = [
    {
      title: 'Royal Bridal Potlis',
      subtitle: 'Zardozi Bullion & Pearl Tassels',
      description: 'Lavish velvet pouches embroidered with genuine silver and gold bullion wire, seed pearls, and ornate drawstring cords.',
      image: BRIDAL_EDITORIAL_IMG,
      category: 'Bridal Potli Bags',
      badge: 'Bridal Trousseau Essential'
    },
    {
      title: 'Thikri Mirror Totes',
      subtitle: 'Hand-Cut Glass Reflection',
      description: 'Hand-cut Belgian mirror glass embedded onto durable Rajasthani fabrics, reflecting centuries of City Palace glasswork.',
      image: MIRROR_TOTE_IMG,
      category: 'Traditional Rajasthani Bags',
      badge: 'Artisan Signature'
    },
    {
      title: 'Kundan & Jeweled Clutches',
      subtitle: 'Cast Brass & Uncut Polki Stones',
      description: 'Solid brass minaudières hand-set with uncut stones, velvet linings, and serpentine chains for evening splendour.',
      image: KUNDAN_CLUTCH_IMG,
      category: 'Metal and Kundan Bags',
      badge: 'Heirloom Keepsake'
    },
    {
      title: 'Everyday Mewari Slings',
      subtitle: 'Contemporary Poise & Craft',
      description: 'Structured silhouettes tailored for modern college and work routines with subtle antique brass fittings and leather trims.',
      image: HAVELI_SLING_IMG,
      category: 'Sling Bags',
      badge: 'Daily Elegance'
    }
  ];

  // Dynamic Bestsellers filtering
  const filteredBestsellers = PRODUCTS.filter((product) => {
    if (bestsellerFilter === 'bridal') {
      return product.category === 'Bridal Potli Bags' || product.category === 'Partywear Bags';
    }
    if (bestsellerFilter === 'mirror') {
      return product.category === 'Traditional Rajasthani Bags' || product.category === 'Banjara Bags';
    }
    if (bestsellerFilter === 'kundan') {
      return product.category === 'Metal and Kundan Bags';
    }
    if (bestsellerFilter === 'slings') {
      return product.category === 'Sling Bags' || product.category === 'Office Bags' || product.category === 'Tote Bags';
    }
    // 'all': Curated top 4 masterpieces
    return [4, 1, 2, 0].includes(product.id);
  });

  // Craftsmanship Atelier Data
  const craftData = {
    thikri: {
      title: 'The Thikri Glass Mirror Inlay',
      origin: 'Udaipur City Palace Chambers (17th Century)',
      timeEstimate: '14–16 Hours per Bag',
      description:
        'Thikri is the ancient Rajasthani art of cutting convex, silver-backed mirror glass into intricate floral, leaf, and geometric petals. Our master artisans hand-crimp each glass fragment onto heavy cotton velvet canvasses using natural adhesives and metallic thread borders, reflecting ambient light with regal splendour.',
      hallmark: '100% Hand-cut Belgian mirror glass, zero plastic foil'
    },
    zardozi: {
      title: 'Zari & Zardozi Bullion Needlework',
      origin: 'Royal Mewar Darbars & Rajput Trousseaus',
      timeEstimate: '18–22 Hours per Bridal Potli',
      description:
        'Zardozi—from the Persian words "zar" (gold) and "dozi" (sewing)—is three-dimensional metallic embroidery. Using polished wooden aari needles, our karigars coil real gold and silver metallic wire around silk foundations, layering seed pearls and metallic beads into heirloom medallions.',
      hallmark: 'Three-dimensional gold bullion wire with baroque pearl tassels'
    },
    kundan: {
      title: 'Hand-Cast Brass & Polki Kundan',
      origin: 'Mewar Royal Jewelry Guilds',
      timeEstimate: '10–12 Hours per Hardcase Clutch',
      description:
        'Each hardcase clutch is forged using gravity-cast brass alloys, finished with antique gold satin electroplating. Gemstone setters painstakingly place uncut Polki crystals into lac-filled metal frames, ensuring each clutch carries the substantial weight and prestige of royal Rajput jewelry.',
      hallmark: 'Solid brass chassis with precision push-lock mechanism'
    }
  };

  // Occasions Data for Section
  const occasionsData = [
    {
      title: 'Royal Wedding & Sangeet',
      description: 'Zardozi velvet potlis, pearl-fringed pouches and bridal trousseau showstoppers.',
      category: 'Bridal Potli Bags',
      productId: 4,
      image: BRIDAL_EDITORIAL_IMG
    },
    {
      title: 'Festive Diwali & Navratri',
      description: 'Authentic Thikri mirror totes, Gota Patti, and vibrant needlework bags.',
      category: 'Traditional Rajasthani Bags',
      productId: 1,
      image: MIRROR_TOTE_IMG
    },
    {
      title: 'Evening Galas & Cocktails',
      description: 'Jeweled Kundan clutch boxes and minaudières reflecting chandelier glow.',
      category: 'Metal and Kundan Bags',
      productId: 2,
      image: KUNDAN_CLUTCH_IMG
    },
    {
      title: 'Daily Poise & Travel',
      description: 'Structured slings, satchels and chic totes crafted for modern comfort.',
      category: 'Sling Bags',
      productId: 7,
      image: HAVELI_SLING_IMG
    }
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() && newsletterEmail.includes('@')) {
      setNewsletterSubmitted(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div className="overflow-x-hidden bg-[#F8F5F0]">
      {/* 1. CAMPAIGN HERO SECTION (100vh FULL-SCREEN ROYAL INTRODUCTION) */}
      <section className="relative w-full h-[100dvh] min-h-[680px] flex items-center justify-center overflow-hidden">
        {/* Background Visual with slow Ken Burns movement */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={HERO_PALACE_IMG}
            alt="Udaipur Royal Palace Interior with Carved Arches and Golden Lighting"
            className="w-full h-full object-cover object-center scale-105 animate-cinematic-pan"
            style={{
              filter: 'brightness(0.92)'
            }}
          />

          {/* Deep Royal Maroon & Charcoal Scrim Overlays for pristine legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#4A131C] via-[#330C12]/70 to-black/80" />
          <div className="absolute inset-0 bg-radial from-transparent via-[#4A131C]/35 to-[#1C1C1C]/75" />
        </div>

        {/* Decorative swaying paisley vines */}
        <div className="absolute top-24 left-6 opacity-30 hidden xl:block pointer-events-none z-10">
          <PaisleyVine side="left" />
        </div>
        <div className="absolute top-24 right-6 opacity-30 hidden xl:block pointer-events-none z-10">
          <PaisleyVine side="right" />
        </div>

        {/* Center Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[#F8F5F0] flex flex-col items-center justify-center space-y-5 pt-16 sm:pt-20">
          {/* Royal Crest Arch */}
          <ClaseraLogo inverted size="hero" showSubtitle={false} />

          {/* Tagline */}
          <p className="text-xs sm:text-sm md:text-base font-serif-luxury tracking-[0.35em] uppercase text-[#C8A96A] font-medium">
            Royal Rajasthani Heritage · Atelier Udaipur
          </p>

          {/* Primary Campaign Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif-luxury font-bold leading-[1.12] text-[#F8F5F0] max-w-4xl tracking-tight text-balance">
            Where Traditional <br className="hidden sm:inline" />
            <span className="text-[#C8A96A] italic font-normal">Meets Modern Elegance</span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-stone-200 max-w-2xl font-light leading-relaxed">
            Handcrafted luxury ladies&apos; handbags, royal bridal potlis, and Thikri mirror clutches born inside the historic market gates of Hatipole, Udaipur. Celebrated by women across India and beyond.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3 w-full sm:w-auto">
            <Link
              to="/collection"
              className="w-full sm:w-auto px-9 py-4 bg-[#C8A96A] hover:bg-[#DEC28C] text-[#1C1C1C] rounded-full font-bold text-xs uppercase tracking-[0.2em] shadow-2xl hover:shadow-[#C8A96A]/25 transition-all duration-300 transform hover:-translate-y-0.5 min-h-[50px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>EXPLORE COLLECTION</span>
              <ArrowRight className="w-4 h-4 text-[#1C1C1C]" />
            </Link>

            <a
              href={SITE_CONFIG.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/10 text-[#F8F5F0] border border-[#C8A96A] rounded-full font-semibold text-xs uppercase tracking-[0.2em] transition-all duration-300 min-h-[50px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WHATSAPP CONCIERGE</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. FLOATING MEWAR ATELIER TRUST STRIP */}
      <section className="bg-[#6D1F2A] text-[#F8F5F0] border-b border-[#C8A96A]/30 py-6 relative z-20 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center lg:text-left divide-y lg:divide-y-0 lg:divide-x divide-[#C8A96A]/20">
            <div className="pt-2 lg:pt-0 lg:px-4 flex flex-col items-center lg:items-start space-y-1">
              <span className="text-[#C8A96A] font-bold text-sm tracking-wider uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" /> 100% Udaipur Handcrafted
              </span>
              <p className="text-xs text-stone-200 font-light">Generational karigar zari, zardozi & mirror embroidery</p>
            </div>

            <div className="pt-4 lg:pt-0 lg:px-4 flex flex-col items-center lg:items-start space-y-1">
              <span className="text-[#C8A96A] font-bold text-sm tracking-wider uppercase flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#C8A96A]" /> Pan-India Express Delivery
              </span>
              <p className="text-xs text-stone-200 font-light">Insured express courier delivery across India</p>
            </div>

            <div className="pt-4 lg:pt-0 lg:px-4 flex flex-col items-center lg:items-start space-y-1">
              <span className="text-[#C8A96A] font-bold text-sm tracking-wider uppercase flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#C8A96A]" /> Wholesale & Retail Direct
              </span>
              <p className="text-xs text-stone-200 font-light">Direct workshop pricing with 6-piece boutique MOQ</p>
            </div>

            <div className="pt-4 lg:pt-0 lg:px-4 flex flex-col items-center lg:items-start space-y-1">
              <span className="text-[#C8A96A] font-bold text-sm tracking-wider uppercase flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C8A96A]" /> Hatipole Heritage Atelier
              </span>
              <p className="text-xs text-stone-200 font-light">72, Inside Hatipole, Udaipur, Rajasthan 313001</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE MEWAR EDIT: HIGH-FASHION CURATED CATEGORIES */}
      <section className="py-20 sm:py-28 bg-[#FAF8F5] border-b border-[#C8A96A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96A] font-bold block mb-2">
              The Curated Edit
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-serif-luxury text-[#6D1F2A]">
              Treasures of Rajasthan
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-stone-600 max-w-xl mx-auto font-light leading-relaxed">
              Explore four signature collections celebrating the living artistry of Mewari craftspeople, tailored for modern celebration and everyday luxury.
            </p>
            <PaisleyDivider className="my-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {curatedCollections.map((col, idx) => (
              <Link
                key={idx}
                to={`/collection?category=${encodeURIComponent(col.category)}`}
                className="group relative rounded-3xl overflow-hidden bg-white border border-[#C8A96A]/40 shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col justify-between hover:-translate-y-1.5"
              >
                {/* Visual Image Container */}
                <div className="relative aspect-[4/3] w-full bg-[#EAE1D2] overflow-hidden">
                  <img
                    src={col.image}
                    alt={col.title}
                    width={640}
                    height={480}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Category Pill Tag */}
                  <div className="absolute top-4 left-4 bg-[#6D1F2A]/90 backdrop-blur-xs text-[#C8A96A] border border-[#C8A96A]/40 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                    {col.badge}
                  </div>

                  {/* Title Overlay on Image */}
                  <div className="absolute bottom-5 inset-x-6 text-white space-y-1">
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C8A96A]">
                      {col.subtitle}
                    </p>
                    <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold tracking-tight text-[#F8F5F0]">
                      {col.title}
                    </h3>
                  </div>
                </div>

                {/* Card Description & CTA Footer */}
                <div className="p-6 bg-white flex flex-col justify-between space-y-4">
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                    {col.description}
                  </p>

                  <div className="pt-3 border-t border-[#C8A96A]/20 flex items-center justify-between text-xs font-bold text-[#6D1F2A] uppercase tracking-wider group-hover:text-[#852634] transition-colors">
                    <span>Explore Handbags</span>
                    <span className="text-[#C8A96A] group-hover:translate-x-1.5 transition-transform flex items-center gap-1 font-bold">
                      View Collection <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE BESTSELLERS WITH INTERACTIVE CATEGORY TABS */}
      <section className="py-20 sm:py-28 bg-[#F8F5F0] border-b border-[#C8A96A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96A] font-bold block mb-1">
                The Masterpieces
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold font-serif-luxury text-[#6D1F2A]">
                Signature Bestsellers
              </h2>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-stone-200/80 rounded-full overflow-x-auto max-w-full">
              {[
                { id: 'all', label: 'All Bestsellers' },
                { id: 'bridal', label: 'Bridal & Evening' },
                { id: 'mirror', label: 'Thikri & Mirror' },
                { id: 'kundan', label: 'Kundan Clutches' },
                { id: 'slings', label: 'Everyday Slings' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBestsellerFilter(tab.id as typeof bestsellerFilter)}
                  className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all whitespace-nowrap cursor-pointer ${
                    bestsellerFilter === tab.id
                      ? 'bg-[#6D1F2A] text-[#F8F5F0] shadow-sm'
                      : 'text-stone-700 hover:text-[#6D1F2A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredBestsellers.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#6D1F2A] hover:bg-[#852634] text-[#F8F5F0] rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-md hover:shadow-xl"
            >
              <span>Explore All 16 Handcrafted Styles</span>
              <ArrowRight className="w-4 h-4 text-[#C8A96A]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. THE ART OF CRAFTSMANSHIP: INTERACTIVE ATELIER FEATURE */}
      <section className="py-20 sm:py-28 bg-[#1C1C1C] text-[#F8F5F0] relative overflow-hidden border-b-2 border-[#C8A96A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96A] font-bold block mb-2">
              Generational Heritage
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-serif-luxury text-[#F8F5F0]">
              The Art of Mewari Craftsmanship
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-stone-300 font-light">
              Step inside our Hatipole atelier where master artisans spend days embroidering a single handbag.
            </p>
            <PaisleyDivider className="my-5 opacity-40" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-[#C8A96A]/40 aspect-[4/3]">
                <img
                  src={CRAFTSMANSHIP_IMG}
                  alt="Traditional Rajasthani Craftsmanship - Hand Embroidering Zari & Mirror Work"
                  width={640}
                  height={480}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-xs text-[#C8A96A] text-[11px] font-semibold px-3 py-1 rounded-full border border-[#C8A96A]/40">
                  Live Hatipole Workshop · Udaipur
                </div>
              </div>

              {/* Overlapping Courtyard Inset */}
              <div className="hidden sm:block absolute -bottom-6 -right-6 w-44 h-44 rounded-2xl overflow-hidden border-2 border-[#C8A96A] shadow-2xl">
                <img
                  src={HAVELI_COURTYARD_IMG}
                  alt="Udaipur Haveli Courtyard"
                  width={180}
                  height={180}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Interactive Craft Selection Column */}
            <div className="lg:col-span-6 space-y-6">
              {/* Interactive Technique Switcher */}
              <div className="flex items-center gap-2 border-b border-[#C8A96A]/30 pb-3">
                {[
                  { id: 'thikri', label: 'Thikri Mirror Glass' },
                  { id: 'zardozi', label: 'Zardozi Gold Bullion' },
                  { id: 'kundan', label: 'Brass & Polki Kundan' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCraftTab(tab.id as typeof craftTab)}
                    className={`pb-2 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 -mb-3.5 cursor-pointer ${
                      craftTab === tab.id
                        ? 'border-[#C8A96A] text-[#C8A96A]'
                        : 'border-transparent text-stone-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Dynamic Craft Story */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between text-xs text-[#C8A96A]">
                  <span className="font-semibold">{craftData[craftTab].origin}</span>
                  <span className="font-mono bg-white/10 px-2.5 py-0.5 rounded-full">{craftData[craftTab].timeEstimate}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#F8F5F0]">
                  {craftData[craftTab].title}
                </h3>

                <p className="text-stone-300 text-sm leading-relaxed font-light">
                  {craftData[craftTab].description}
                </p>

                <div className="p-4 bg-white/5 rounded-2xl border border-[#C8A96A]/30 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C8A96A] shrink-0" />
                  <span className="text-xs text-stone-200">
                    <strong className="text-[#C8A96A]">Atelier Guarantee:</strong> {craftData[craftTab].hallmark}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#C8A96A]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="text-xs text-stone-300">
                  <p className="font-serif italic text-stone-200">
                    &ldquo;Some businesses begin with an idea. Some visions begin with a legacy.&rdquo;
                  </p>
                  <span className="text-[10px] uppercase tracking-wider text-[#C8A96A] font-bold mt-1 block">
                    — Ibrahim · Founder, CLASERA BAGS
                  </span>
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C8A96A] hover:bg-[#DEC28C] text-[#1C1C1C] rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shrink-0 shadow-md hover:shadow-lg"
                >
                  <span>The Story Behind CLASERA</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE OCCASION & STYLE FINDER */}
      <section className="py-20 sm:py-28 bg-[#FAF8F5] border-b border-[#C8A96A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96A] font-bold block mb-2">
              Curate for Celebrations
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-serif-luxury text-[#6D1F2A]">
              Shop by Occasion
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-stone-600 font-light">
              Whether curating a wedding trousseau, attending a Diwali soiree, or elevating daily attire.
            </p>
            <PaisleyDivider className="my-5" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {occasionsData.map((occ, idx) => (
              <Link
                key={idx}
                to={`/collection?category=${encodeURIComponent(occ.category)}`}
                className="group relative bg-white rounded-3xl p-5 border border-[#C8A96A]/35 shadow-sm hover:shadow-xl hover:border-[#6D1F2A] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F1EDE4] border border-[#C8A96A]/20 mb-4">
                    <img
                      src={occ.image}
                      alt={occ.title}
                      width={320}
                      height={240}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-serif-luxury font-bold text-lg text-[#1C1C1C] group-hover:text-[#6D1F2A] transition-colors">
                    {occ.title}
                  </h3>
                  <p className="text-xs text-stone-500 mt-1.5 leading-relaxed font-light">
                    {occ.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#C8A96A]/20 flex items-center justify-between text-xs font-bold text-[#6D1F2A] uppercase tracking-wider">
                  <span>Explore Styles</span>
                  <span className="text-[#C8A96A] group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE STYLE FINDER QUIZ SECTION */}
      <StyleFinder />

      {/* 8. WHOLESALE & BOUTIQUE DIRECT CONCIERGE BANNER */}
      <section className="py-16 bg-[#52161F] text-[#F8F5F0] border-y border-[#C8A96A]/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3 text-center lg:text-left">
              <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96A] font-bold block">
                Boutiques · Bridal Salons · Wedding Curators
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif-luxury font-bold text-[#F8F5F0]">
                Stock CLASERA In Your Boutique
              </h2>
              <p className="text-xs sm:text-sm text-stone-200 font-light max-w-2xl leading-relaxed">
                Source authentic handcrafted Udaipur handbags directly from our Hatipole workshop with wholesale tiered pricing from MOQ 6 pieces. Express pan-India delivery.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center lg:justify-end">
              <a
                href={SITE_CONFIG.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-full font-bold text-xs uppercase tracking-wider text-center shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Wholesale Inquiry</span>
              </a>
              <Link
                to="/wholesale"
                className="px-6 py-3.5 bg-[#C8A96A] hover:bg-[#DEC28C] text-[#1C1C1C] rounded-full font-bold text-xs uppercase tracking-wider text-center shadow-md transition-colors"
              >
                View Wholesale Terms
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. REAL CUSTOMER REVIEWS CAROUSEL */}
      <ReviewsCarousel />

      {/* 10. INSTAGRAM SHOWCASE: @claserabags LOOKBOOK */}
      <section className="py-20 sm:py-28 bg-[#F8F5F0] border-b border-[#C8A96A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96A] font-bold block mb-1">
                Social Lookbook
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold font-serif-luxury text-[#6D1F2A]">
                The World of CLASERA
              </h2>
            </div>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#6D1F2A] hover:bg-[#52161F] text-[#F8F5F0] rounded-full text-xs font-bold uppercase tracking-widest shadow-md transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#C8A96A]" />
              <span>Follow @claserabags</span>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { img: BRIDAL_EDITORIAL_IMG, tag: 'Bridal Series' },
              { img: MIRROR_TOTE_IMG, tag: 'Thikri Mirror' },
              { img: KUNDAN_CLUTCH_IMG, tag: 'Kundan Jeweled' },
              { img: HAVELI_SLING_IMG, tag: 'Mewari Slings' }
            ].map((item, idx) => (
              <a
                key={idx}
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-3xl overflow-hidden bg-[#F1EDE4] border border-[#C8A96A]/40 block shadow-sm"
              >
                <img
                  src={item.img}
                  alt="CLASERA BAGS on Instagram"
                  width={360}
                  height={360}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-[#6D1F2A]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4 text-center">
                  <Instagram className="w-8 h-8 mb-2 text-[#C8A96A]" />
                  <span className="text-xs font-semibold tracking-wider uppercase">{item.tag}</span>
                  <span className="text-[10px] text-stone-300 mt-1">@claserabags</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 11. NEWSLETTER ("Be Part of Our Royal Circle") */}
      <section className="py-20 bg-[#6D1F2A] text-[#F8F5F0] relative overflow-hidden border-b border-[#C8A96A]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#52161F] border border-[#C8A96A] flex items-center justify-center text-[#C8A96A]">
            <Crown className="w-6 h-6" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-serif-luxury">
            Be Part of Our Royal Circle
          </h2>

          <p className="text-xs sm:text-sm text-stone-200 max-w-xl mx-auto font-light leading-relaxed">
            Subscribe to receive private invitations to new bridal releases, festive preview discounts, and glimpses inside our Udaipur artisan workshops.
          </p>

          {newsletterSubmitted ? (
            <div className="p-4 bg-[#52161F] border border-[#C8A96A] rounded-2xl max-w-md mx-auto flex items-center justify-center gap-2 text-xs font-semibold text-[#C8A96A]">
              <Check className="w-4 h-4" /> Welcome to the CLASERA Royal Circle. Use code <strong>WELCOME10</strong> for 10% off.
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 px-5 py-3.5 rounded-full text-xs bg-white text-stone-900 border border-[#C8A96A] focus:outline-none focus:ring-2 focus:ring-[#C8A96A]"
              />
              <button
                type="submit"
                className="px-7 py-3.5 bg-[#C8A96A] hover:bg-[#DEC28C] text-[#1C1C1C] rounded-full text-xs font-bold uppercase tracking-widest transition-colors shadow-md min-h-[46px] cursor-pointer"
              >
                JOIN CIRCLE
              </button>
            </form>
          )}

          <p className="text-[10px] text-stone-300">
            We respect your privacy. No spam. You may unsubscribe at any time.
          </p>
        </div>
      </section>
    </div>
  );
};
