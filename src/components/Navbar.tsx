/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Search,
  User,
  Menu,
  X,
  Sparkles,
  Phone,
  ArrowRight,
  MessageCircle,
  Clock,
  ShieldCheck
} from 'lucide-react';
import { ClaseraLogo } from './PaisleyMotif.tsx';
import { useStore } from '../context/StoreContext.tsx';
import { SITE_CONFIG } from '../data/site.ts';
import { AccountModal } from './AccountModal.tsx';

export const Navbar: React.FC = () => {
  const { cartCount, wishlistCount, setIsCartOpen, setIsWishlistOpen, subtotal } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setIsScrolled(currentScroll > 36);

      const winScroll = document.documentElement.scrollTop;
      const height =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (height > 0) {
        setScrollProgress((winScroll / height) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/collection?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleQuickSearch = (term: string) => {
    navigate(`/collection?q=${encodeURIComponent(term)}`);
    setSearchOpen(false);
    setSearchQuery('');
  };

  // Curated Luxury Navigation Links
  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'SHOP ALL', path: '/collection' },
    { name: 'OUR STORY', path: '/about' },
    { name: 'WHOLESALE', path: '/wholesale' },
    { name: 'CONTACT', path: '/contact' }
  ];

  // Dynamic positioning:
  // On Home, sits absolutely over the 100vh hero banner when at top;
  // Transitions to fixed deep Royal Maroon with antique gold border on scroll.
  const isTransparentNav = isHome && !isScrolled;

  const navContainerClass = isHome
    ? (isScrolled
        ? 'fixed top-0 inset-x-0 z-50 bg-[#6D1F2A]/98 backdrop-blur-md shadow-2xl transition-all duration-300'
        : 'absolute top-0 inset-x-0 z-40 bg-transparent transition-all duration-300')
    : 'sticky top-0 z-40 bg-[#6D1F2A] shadow-md';

  const headerBgClass = isTransparentNav
    ? 'bg-gradient-to-b from-black/85 via-black/40 to-transparent text-[#F8F5F0] border-b border-[#C8A96A]/20 py-3 sm:py-3.5 transition-all duration-300'
    : 'bg-[#6D1F2A] text-[#F8F5F0] border-b border-[#C8A96A]/35 shadow-lg py-2.5 sm:py-3 backdrop-blur-md transition-all duration-300';

  return (
    <>
      <div className={navContainerClass}>
        {/* Main Header (3-Zone Contract) */}
        <header className={`relative z-40 transition-all duration-300 ${headerBgClass}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-3 md:gap-4 lg:gap-6 xl:gap-8">
              {/* Zone 1: Brand Wordmark with Rajput Arch Crest */}
              <Link
                to="/"
                className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A] rounded-sm shrink-0 flex items-center"
                aria-label="CLASERA BAGS Home"
              >
                <ClaseraLogo inverted size="sm" showSubtitle={false} />
              </Link>

              {/* Zone 2: Navigation Links */}
              <nav className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-7 text-[11px] xl:text-xs font-semibold tracking-[0.1em] xl:tracking-[0.16em] uppercase text-[#F8F5F0] shrink-0">
                {navLinks.map((link, idx) => (
                  <NavLink
                    key={idx}
                    to={link.path}
                    className={({ isActive }) =>
                      `relative py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-[#C8A96A] font-bold'
                          : 'text-[#F8F5F0] hover:text-[#C8A96A]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <span className="flex items-center gap-1 whitespace-nowrap">
                        {link.name}
                        {isActive && (
                          <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#C8A96A] rounded-full" />
                        )}
                      </span>
                    )}
                  </NavLink>
                ))}
              </nav>

              {/* Zone 3: Interactive Affordances & CTA */}
              <div className="flex items-center gap-1 sm:gap-1.5 xl:gap-2 text-[#F8F5F0] shrink-0">
                {/* Search Button */}
                <button
                  type="button"
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="p-2 text-[#F8F5F0] hover:text-[#C8A96A] transition-colors rounded-full hover:bg-white/10 min-w-[38px] min-h-[38px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center cursor-pointer shrink-0"
                  aria-label="Search Handbags"
                >
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                </button>

                {/* Account / Concierge Button */}
                <button
                  type="button"
                  onClick={() => setAccountModalOpen(true)}
                  className="p-2 text-[#F8F5F0] hover:text-[#C8A96A] transition-colors rounded-full hover:bg-white/10 min-w-[38px] min-h-[38px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center cursor-pointer shrink-0"
                  aria-label="Royal Patron Concierge"
                  title="Royal Patron Account & Tracking"
                >
                  <User className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                </button>

                {/* Wishlist Button */}
                <button
                  type="button"
                  onClick={() => setIsWishlistOpen(true)}
                  className="relative p-2 text-[#F8F5F0] hover:text-[#C8A96A] transition-colors rounded-full hover:bg-white/10 min-w-[38px] min-h-[38px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center cursor-pointer shrink-0"
                  aria-label={`Wishlist, ${wishlistCount} saved items`}
                >
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                  {wishlistCount > 0 && (
                    <span className="absolute top-1 right-1 bg-[#C8A96A] text-[#1C1C1C] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums shadow-sm">
                      {wishlistCount}
                    </span>
                  )}
                </button>

                {/* Shopping Bag Button */}
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  className="relative p-2 text-[#F8F5F0] hover:text-[#C8A96A] transition-colors rounded-full hover:bg-white/10 min-w-[38px] min-h-[38px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center cursor-pointer shrink-0"
                  aria-label={`Shopping Bag, ${cartCount} items`}
                >
                  <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                  {cartCount > 0 && (
                    <span className="absolute top-1 right-1 bg-[#C8A96A] text-[#1C1C1C] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums shadow-sm animate-bounce">
                      {cartCount}
                    </span>
                  )}
                </button>

                {/* Primary Action Button: Order on WhatsApp */}
                <a
                  href={SITE_CONFIG.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#C8A96A] hover:bg-[#DEC28C] text-[#1C1C1C] rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg min-h-[36px] cursor-pointer shrink-0 whitespace-nowrap ml-1"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#1C1C1C]" />
                  <span>Concierge</span>
                </a>

                {/* Mobile Menu Toggle */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden p-2 text-[#F8F5F0] hover:text-[#C8A96A] transition-colors rounded-full hover:bg-white/10 min-w-[38px] min-h-[38px] flex items-center justify-center cursor-pointer shrink-0"
                  aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Navigation Menu'}
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>

          {/* Scroll Progress Line */}
          <div className="absolute bottom-0 left-0 w-full h-[2px] bg-transparent">
            <div
              className="h-full bg-gradient-to-r from-[#C8A96A] to-[#DEC28C] transition-all duration-100 ease-out"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          {/* Dropdown Live Search Drawer */}
          {searchOpen && (
            <div className="border-t border-[#C8A96A]/30 bg-[#52161F] px-4 py-4 shadow-2xl animate-fadeIn">
              <div className="max-w-2xl mx-auto space-y-3">
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C8A96A]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search royal bridal potlis, mirror totes, kundan clutches..."
                      className="w-full pl-10 pr-4 py-2.5 text-sm sm:text-xs bg-[#6D1F2A] border border-[#C8A96A]/60 rounded-full focus:outline-none focus:border-[#C8A96A] text-[#F8F5F0] placeholder:text-stone-300"
                      autoFocus
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#C8A96A] text-[#1C1C1C] rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#DEC28C] transition-colors whitespace-nowrap min-h-[42px]"
                  >
                    Search
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="p-2 text-stone-300 hover:text-white min-w-[42px] min-h-[42px] flex items-center justify-center cursor-pointer"
                    aria-label="Close search"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </form>

                {/* Popular Search Suggestions */}
                <div className="flex items-center gap-2 flex-wrap text-xs text-stone-300 pt-1">
                  <span className="text-[#C8A96A] font-medium text-[11px] uppercase tracking-wider">
                    Popular:
                  </span>
                  {[
                    'Bridal Potli',
                    'Thikri Mirror Tote',
                    'Kundan Clutch',
                    'Banjara Sling',
                    'Zardozi'
                  ].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => handleQuickSearch(term)}
                      className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#C8A96A]/20 hover:text-[#C8A96A] transition-colors text-[11px] cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </header>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#6D1F2A] text-[#F8F5F0] animate-fadeIn">
          {/* Mobile Drawer Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#C8A96A]/30 bg-[#52161F]">
            <ClaseraLogo inverted size="sm" showSubtitle={false} />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-full hover:bg-white/10 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#F8F5F0] cursor-pointer"
              aria-label="Close navigation"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Drawer Body */}
          <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col justify-between">
            <nav className="flex flex-col space-y-4 font-serif-luxury tracking-wide">
              {navLinks.map((link, idx) => (
                <Link
                  key={idx}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl text-[#F8F5F0] hover:text-[#C8A96A] transition-colors pb-3 border-b border-[#C8A96A]/20 flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-sans tracking-widest text-[#C8A96A]">→</span>
                </Link>
              ))}

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAccountModalOpen(true);
                }}
                className="text-2xl text-[#F8F5F0] hover:text-[#C8A96A] transition-colors pb-3 border-b border-[#C8A96A]/20 flex items-center justify-between text-left cursor-pointer"
              >
                <span>ROYAL CONCIERGE & ORDERS</span>
                <span className="text-xs font-sans tracking-widest text-[#C8A96A]">→</span>
              </button>
            </nav>

            {/* Mobile Drawer Footer */}
            <div className="pt-6 border-t border-[#C8A96A]/30 space-y-3.5">
              <a
                href={SITE_CONFIG.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#25D366] text-white rounded-xl font-bold flex items-center justify-center gap-2 text-xs uppercase tracking-wider shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Concierge: {SITE_CONFIG.phoneDisplay}
              </a>

              <div className="p-3 bg-black/25 rounded-xl border border-[#C8A96A]/30 text-center text-xs text-stone-300 space-y-1">
                <p className="font-semibold text-[#C8A96A]">Hatipole Heritage Atelier</p>
                <p className="text-[11px] text-stone-400">72, Inside Hatipole, Udaipur, Rajasthan 313001</p>
                <p className="text-[10px] text-stone-400 pt-1">Pan-India Express Safe Shipping</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Account Concierge Modal */}
      <AccountModal
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
      />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </>
  );
};
