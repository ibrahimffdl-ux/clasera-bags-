/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

/**
 * Royal Rajasthani Toran Arch Crest
 */
export const ToranCrest: React.FC<{
  width?: number;
  height?: number;
  color?: string;
  className?: string;
}> = ({ width = 80, height = 40, color = '#C8A96A', className = '' }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 80 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    {/* Top Royal Apex Sphere */}
    <circle cx="40" cy="6.5" r="4.2" fill={color} />

    {/* Outer Royal Arch */}
    <path
      d="M 8 36 C 18 14, 62 14, 72 36"
      stroke={color}
      strokeWidth="2.8"
      strokeLinecap="round"
    />

    {/* Palace Bracket Rivets / Underside Carved Tabs */}
    <circle cx="26" cy="22.5" r="2.2" fill={color} />
    <circle cx="54" cy="22.5" r="2.2" fill={color} />

    {/* Inner Concentric Dashed Arch / Jharokha Vault */}
    <path
      d="M 18 36 C 26 21, 54 21, 62 36"
      stroke={color}
      strokeWidth="1.6"
      strokeDasharray="2.5 2.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * CLASERA BAGS Brand Wordmark & Royal Rajasthani Arch Crest
 */
export const ClaseraLogo: React.FC<{
  className?: string;
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showSubtitle?: boolean;
}> = ({ className = '', inverted = false, size = 'md', showSubtitle = true }) => {
  const textColor = inverted ? 'text-[#F8F5F0]' : 'text-[#6D1F2A]';
  const accentColor = '#C8A96A';

  const config = {
    sm: {
      claseraText: 'text-lg sm:text-xl tracking-[0.24em]',
      bagsText: 'text-[9px] sm:text-[10px] tracking-[0.28em]',
      crestWidth: 34,
      crestHeight: 17,
      crestMargin: 'mb-0.5 sm:mb-1',
      bagsMargin: 'ml-2 sm:ml-2.5 mb-[2px]',
      subText: 'text-[8px] tracking-[0.35em] mt-1'
    },
    md: {
      claseraText: 'text-2xl sm:text-3xl tracking-[0.25em]',
      bagsText: 'text-xs sm:text-sm tracking-[0.3em]',
      crestWidth: 46,
      crestHeight: 23,
      crestMargin: 'mb-1',
      bagsMargin: 'ml-2.5 sm:ml-3 mb-[3px]',
      subText: 'text-[9px] sm:text-[10px] tracking-[0.38em] mt-1.5'
    },
    lg: {
      claseraText: 'text-3xl sm:text-4xl tracking-[0.26em]',
      bagsText: 'text-sm sm:text-base tracking-[0.32em]',
      crestWidth: 60,
      crestHeight: 30,
      crestMargin: 'mb-1.5',
      bagsMargin: 'ml-3 sm:ml-3.5 mb-[4px]',
      subText: 'text-[10px] sm:text-xs tracking-[0.4em] mt-2'
    },
    hero: {
      claseraText: 'text-4xl sm:text-6xl md:text-7xl tracking-[0.28em]',
      bagsText: 'text-base sm:text-xl md:text-2xl tracking-[0.34em]',
      crestWidth: 92,
      crestHeight: 46,
      crestMargin: 'mb-2 sm:mb-3',
      bagsMargin: 'ml-3 sm:ml-5 md:ml-6 mb-[5px] sm:mb-[8px]',
      subText: 'text-xs sm:text-sm tracking-[0.45em] mt-3'
    }
  }[size];

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      {/* Brand Lockup: Toran Crest centered strictly over CLASERA (S & E), BAGS to the right */}
      <div className="inline-flex items-end">
        {/* CLASERA column with Toran Crest perfectly centered above S and E */}
        <div className="relative inline-flex flex-col items-center">
          {/* Royal Toran Arch Crest */}
          <svg
            width={config.crestWidth}
            height={config.crestHeight}
            viewBox="0 0 80 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`shrink-0 ${config.crestMargin} transition-transform duration-300 group-hover:scale-105`}
            aria-hidden="true"
          >
            {/* Top Royal Apex Sphere */}
            <circle cx="40" cy="6.5" r="4.2" fill={accentColor} />

            {/* Outer Royal Arch */}
            <path
              d="M 8 36 C 18 14, 62 14, 72 36"
              stroke={accentColor}
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Palace Bracket Rivets / Underside Carved Tabs */}
            <circle cx="26" cy="22.5" r="2.2" fill={accentColor} />
            <circle cx="54" cy="22.5" r="2.2" fill={accentColor} />

            {/* Inner Concentric Dashed Arch / Jharokha Vault */}
            <path
              d="M 18 36 C 26 21, 54 21, 62 36"
              stroke={accentColor}
              strokeWidth="1.6"
              strokeDasharray="2.5 2.5"
              strokeLinecap="round"
            />
          </svg>

          {/* CLASERA Wordmark */}
          <span
            style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif" }}
            className={`font-bold uppercase ${textColor} ${config.claseraText} leading-none transition-colors drop-shadow-xs`}
          >
            CLASERA
          </span>
        </div>

        {/* BAGS: Positioned to the right of CLASERA, baseline-aligned */}
        <span
          style={{ fontFamily: "'Montserrat', sans-serif" }}
          className={`font-bold uppercase text-[#C8A96A] ${config.bagsText} leading-none ${config.bagsMargin}`}
        >
          BAGS
        </span>
      </div>

      {/* Subtitle */}
      {showSubtitle && (
        <span
          className={`uppercase font-medium text-[#C8A96A] ${config.subText}`}
        >
          UDAIPUR · RAJASTHAN
        </span>
      )}
    </div>
  );
};

/**
 * Royal Gold Paisley Section Divider with central medallion
 */
export const PaisleyDivider: React.FC<{
  className?: string;
  width?: string;
}> = ({ className = '', width = 'w-48 sm:w-64' }) => {
  return (
    <div className={`flex items-center justify-center gap-3 my-6 ${className}`} aria-hidden="true">
      <div className={`h-[1px] ${width} bg-gradient-to-r from-transparent via-[#C8A96A] to-[#C8A96A]/40`} />
      <svg
        width="34"
        height="26"
        viewBox="0 0 40 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-[#C8A96A]"
      >
        <path
          d="M20 2 C24 8, 32 10, 32 18 C32 24, 26 28, 20 28 C14 28, 8 24, 8 18 C8 10, 16 8, 20 2 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="20" cy="18" r="4" fill="currentColor" />
        <path d="M2 18 L6 18 M34 18 L38 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <div className={`h-[1px] ${width} bg-gradient-to-l from-transparent via-[#C8A96A] to-[#C8A96A]/40`} />
    </div>
  );
};

/**
 * Subtle swaying floral vine decoration
 */
export const PaisleyVine: React.FC<{
  className?: string;
  side?: 'left' | 'right';
}> = ({ className = '', side = 'left' }) => {
  const isRight = side === 'right';
  return (
    <div
      className={`pointer-events-none select-none transition-transform duration-1000 ${
        isRight ? 'scale-x-[-1]' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        width="160"
        height="320"
        viewBox="0 0 160 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20 310 C40 260, 20 210, 60 160 C100 110, 80 50, 140 10"
          stroke="#C8A96A"
          strokeWidth="1.5"
          strokeDasharray="6 3"
          strokeLinecap="round"
          opacity="0.4"
        />
        {/* Curled paisley leaves */}
        <path
          d="M58 162 C70 150, 90 155, 85 170 C80 185, 60 175, 58 162 Z"
          fill="#C8A96A"
          opacity="0.25"
        />
        <path
          d="M30 240 C15 230, 15 210, 30 215 C45 220, 40 235, 30 240 Z"
          fill="#C8A96A"
          opacity="0.2"
        />
        <path
          d="M95 110 C110 95, 125 105, 120 120 C115 135, 100 125, 95 110 Z"
          fill="#C8A96A"
          opacity="0.25"
        />
        <circle cx="140" cy="10" r="5" fill="#C8A96A" opacity="0.4" />
      </svg>
    </div>
  );
};

/**
 * Google Reviews G Logo Mark
 */
export const GoogleGMark: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.24v3.15C3.26 21.36 7.33 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.24C.45 8.14 0 9.89 0 12s.45 3.86 1.24 5.42l4.04-3.15z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.24 6.58l4.04 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
    />
  </svg>
);
