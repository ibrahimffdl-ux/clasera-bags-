/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * ============================================================================
 * CLASERA BAGS — PRODUCT IMAGES REPOSITORY
 * ============================================================================
 * HOW TO DROP IN REAL PHOTOS LATER:
 * To use real studio photographs for any product, replace the SVG Data URL string 
 * in the PRODUCT_IMAGES map below with your high-resolution image URL:
 *   e.g. 0: "https://your-cdn.com/products/clb-1001-banjara-sling.jpg"
 * All images are rendered with strict width/height attributes, lazy-loading,
 * and automatic onError fallbacks so broken links gracefully revert to our
 * luxury vector illustrations.
 * ============================================================================
 */

function createBagSvg({
  type,
  title,
  sku,
  primaryColor = '#6D1F2A',
  accentColor = '#C8A96A',
  bagColor = '#52161F',
  secondaryColor = '#DEC28C'
}: {
  type: 'potli' | 'clutch' | 'tote' | 'sling' | 'vanity' | 'wallet';
  title: string;
  sku: string;
  primaryColor?: string;
  accentColor?: string;
  bagColor?: string;
  secondaryColor?: string;
}): string {
  // SVG drawing based on bag silhouette type
  let bagShape = '';

  if (type === 'potli') {
    bagShape = `
      <!-- Potli Pouch Body -->
      <path d="M120 180 C110 240, 90 320, 150 350 C210 380, 270 380, 330 350 C390 320, 370 240, 360 180 C340 170, 320 150, 240 150 C160 150, 140 170, 120 180 Z" fill="${bagColor}" stroke="${accentColor}" stroke-width="4"/>
      <!-- Neck Gather & Pleats -->
      <path d="M135 175 Q240 195 345 175" fill="none" stroke="${accentColor}" stroke-width="3"/>
      <path d="M150 160 Q240 175 330 160" fill="none" stroke="${secondaryColor}" stroke-width="2"/>
      <path d="M130 140 C140 110, 180 100, 240 100 C300 100, 340 110, 350 140" fill="${primaryColor}" stroke="${accentColor}" stroke-width="3"/>
      <!-- Gold Drawstring & Hanging Pearl Tassels -->
      <path d="M160 175 C140 210, 130 260, 140 290" fill="none" stroke="${accentColor}" stroke-width="3.5" stroke-dasharray="4 2"/>
      <circle cx="140" cy="295" r="7" fill="${secondaryColor}" stroke="${accentColor}" stroke-width="2"/>
      <circle cx="138" cy="312" r="5" fill="#FFFFFF"/>
      <path d="M320 175 C340 210, 350 260, 340 290" fill="none" stroke="${accentColor}" stroke-width="3.5" stroke-dasharray="4 2"/>
      <circle cx="340" cy="295" r="7" fill="${secondaryColor}" stroke="${accentColor}" stroke-width="2"/>
      <circle cx="342" cy="312" r="5" fill="#FFFFFF"/>
      <!-- Center Zardozi Medallion -->
      <circle cx="240" cy="265" r="45" fill="none" stroke="${accentColor}" stroke-width="2" stroke-dasharray="5 3"/>
      <circle cx="240" cy="265" r="32" fill="${primaryColor}" stroke="${secondaryColor}" stroke-width="1.5"/>
      <circle cx="240" cy="265" r="12" fill="${accentColor}"/>
      <!-- Top Pearl Handle -->
      <path d="M180 120 C180 40, 300 40, 300 120" fill="none" stroke="${accentColor}" stroke-width="6" stroke-linecap="round"/>
      <path d="M180 120 C180 40, 300 40, 300 120" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="8 6"/>
    `;
  } else if (type === 'clutch') {
    bagShape = `
      <!-- Clutch Hardcase Body -->
      <rect x="100" y="160" width="280" height="170" rx="20" fill="${bagColor}" stroke="${accentColor}" stroke-width="5"/>
      <!-- Outer Metal Frame Bevel -->
      <rect x="110" y="170" width="260" height="150" rx="14" fill="none" stroke="${secondaryColor}" stroke-width="2" stroke-dasharray="8 4"/>
      <!-- Faceted Kundan Clasp -->
      <rect x="215" y="140" width="50" height="26" rx="6" fill="${accentColor}" stroke="#FFF" stroke-width="1.5"/>
      <polygon points="240,143 256,153 240,163 224,153" fill="#FFF8E7"/>
      <!-- Intricate Jali Lattice on Face -->
      <g stroke="${accentColor}" stroke-width="1.2" opacity="0.85">
        <line x1="130" y1="180" x2="350" y2="310"/>
        <line x1="160" y1="180" x2="350" y2="290"/>
        <line x1="130" y1="200" x2="330" y2="310"/>
        <line x1="350" y1="180" x2="130" y2="310"/>
        <line x1="320" y1="180" x2="130" y2="290"/>
        <line x1="350" y1="200" x2="150" y2="310"/>
      </g>
      <!-- Center Emblem -->
      <circle cx="240" cy="245" r="28" fill="${primaryColor}" stroke="${accentColor}" stroke-width="2.5"/>
      <circle cx="240" cy="245" r="14" fill="none" stroke="${secondaryColor}" stroke-width="1.5"/>
      <!-- Serpentine Shoulder Chain -->
      <path d="M110 160 C70 120, 80 60, 240 60 C400 60, 410 120, 370 160" fill="none" stroke="${accentColor}" stroke-width="3" stroke-dasharray="5 3"/>
    `;
  } else if (type === 'tote') {
    bagShape = `
      <!-- Tote Body -->
      <polygon points="110,170 370,170 345,360 135,360" fill="${bagColor}" stroke="${accentColor}" stroke-width="4"/>
      <!-- Base Gusset -->
      <polygon points="135,360 345,360 330,375 150,375" fill="${primaryColor}" stroke="${accentColor}" stroke-width="2"/>
      <!-- Shoulder Straps -->
      <path d="M165 200 L165 90 C165 60, 210 60, 210 90 L210 200" fill="none" stroke="${accentColor}" stroke-width="5" stroke-linecap="round"/>
      <path d="M270 200 L270 90 C270 60, 315 60, 315 90 L315 200" fill="none" stroke="${accentColor}" stroke-width="5" stroke-linecap="round"/>
      <!-- Strap Rivets -->
      <circle cx="165" cy="205" r="4" fill="${secondaryColor}"/>
      <circle cx="210" cy="205" r="4" fill="${secondaryColor}"/>
      <circle cx="270" cy="205" r="4" fill="${secondaryColor}"/>
      <circle cx="315" cy="205" r="4" fill="${secondaryColor}"/>
      <!-- Front Mirror Work / Panel Accent -->
      <rect x="155" y="230" width="170" height="90" rx="8" fill="${primaryColor}" stroke="${accentColor}" stroke-width="2"/>
      <circle cx="240" cy="275" r="24" fill="none" stroke="${secondaryColor}" stroke-width="2" stroke-dasharray="4 2"/>
      <circle cx="240" cy="275" r="10" fill="${accentColor}"/>
      <!-- Soft Fawn Trim Line -->
      <line x1="120" y1="190" x2="360" y2="190" stroke="${secondaryColor}" stroke-width="2"/>
    `;
  } else if (type === 'vanity') {
    bagShape = `
      <!-- Structured Vanity Case Box -->
      <rect x="110" y="160" width="260" height="190" rx="16" fill="${bagColor}" stroke="${accentColor}" stroke-width="4"/>
      <!-- Lid Seam with Golden Zipper -->
      <line x1="110" y1="210" x2="370" y2="210" stroke="${accentColor}" stroke-width="4"/>
      <line x1="110" y1="210" x2="370" y2="210" stroke="#FFF" stroke-width="1.5" stroke-dasharray="3 3"/>
      <!-- Dual Zipper Pullers -->
      <circle cx="230" cy="210" r="5" fill="${secondaryColor}"/>
      <circle cx="250" cy="210" r="5" fill="${secondaryColor}"/>
      <!-- Top Arch Handle -->
      <path d="M190 160 L190 120 C190 105, 290 105, 290 120 L290 160" fill="none" stroke="${accentColor}" stroke-width="6" stroke-linecap="round"/>
      <!-- Decorative Quilted Crosses -->
      <g stroke="${secondaryColor}" stroke-width="1" opacity="0.6">
        <line x1="130" y1="230" x2="350" y2="330"/>
        <line x1="350" y1="230" x2="130" y2="330"/>
      </g>
      <!-- Center CLASERA Emblem Plaque -->
      <rect x="210" y="260" width="60" height="24" rx="4" fill="${primaryColor}" stroke="${accentColor}" stroke-width="1.5"/>
      <text x="240" y="276" font-family="serif" font-size="9" fill="${secondaryColor}" text-anchor="middle" letter-spacing="1">CLASERA</text>
    `;
  } else if (type === 'wallet') {
    bagShape = `
      <!-- Accordion / Bi-Fold Luxury Wallet -->
      <rect x="120" y="170" width="240" height="150" rx="12" fill="${bagColor}" stroke="${accentColor}" stroke-width="4"/>
      <!-- Wallet Flap -->
      <path d="M120 170 L240 230 L360 170" fill="${primaryColor}" stroke="${accentColor}" stroke-width="3"/>
      <!-- Metallic Snap Button Crest -->
      <circle cx="240" cy="235" r="12" fill="${accentColor}" stroke="#FFF" stroke-width="1.5"/>
      <circle cx="240" cy="235" r="6" fill="${primaryColor}"/>
      <!-- Fine Gold Edge Stitching -->
      <rect x="126" y="176" width="228" height="138" rx="8" fill="none" stroke="${secondaryColor}" stroke-width="1.5" stroke-dasharray="5 3"/>
      <!-- Brocade Pattern Lines -->
      <path d="M140 270 Q240 250 340 270" fill="none" stroke="${accentColor}" stroke-width="1.5" opacity="0.7"/>
      <path d="M140 290 Q240 270 340 290" fill="none" stroke="${accentColor}" stroke-width="1.5" opacity="0.7"/>
    `;
  } else {
    // Sling Bag
    bagShape = `
      <!-- Saddle Sling Body -->
      <path d="M130 170 C130 170, 130 330, 240 350 C350 330, 350 170, 350 170 Z" fill="${bagColor}" stroke="${accentColor}" stroke-width="4"/>
      <!-- Curved Over-Flap -->
      <path d="M120 160 C120 250, 240 290, 240 290 C240 290, 360 250, 360 160 Z" fill="${primaryColor}" stroke="${accentColor}" stroke-width="3"/>
      <!-- Antique Brass Buckle -->
      <rect x="220" y="270" width="40" height="30" rx="4" fill="${accentColor}" stroke="#FFF" stroke-width="1.5"/>
      <rect x="226" y="276" width="28" height="18" rx="2" fill="${bagColor}"/>
      <line x1="240" y1="270" x2="240" y2="300" stroke="${accentColor}" stroke-width="3"/>
      <!-- Long Leather Sling Strap -->
      <path d="M120 170 C90 100, 120 40, 240 40 C360 40, 390 100, 360 170" fill="none" stroke="${accentColor}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="120" cy="170" r="5" fill="${secondaryColor}"/>
      <circle cx="360" cy="170" r="5" fill="${secondaryColor}"/>
      <!-- Tribal Banjara Stitching / Mirror Accents -->
      <circle cx="180" cy="220" r="7" fill="${secondaryColor}" stroke="${accentColor}" stroke-width="1.5"/>
      <circle cx="300" cy="220" r="7" fill="${secondaryColor}" stroke="${accentColor}" stroke-width="1.5"/>
      <circle cx="240" cy="210" r="9" fill="${secondaryColor}" stroke="${accentColor}" stroke-width="1.5"/>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 440" width="100%" height="100%">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FBF9F5"/>
        <stop offset="100%" stop-color="#F1EDE4"/>
      </linearGradient>
      <radialGradient id="vignette" cx="50%" cy="50%" r="50%">
        <stop offset="60%" stop-color="#F8F5F0" stop-opacity="0"/>
        <stop offset="100%" stop-color="#C8A96A" stop-opacity="0.18"/>
      </radialGradient>
      <filter id="royalShadow" x="-10%" y="-10%" width="130%" height="130%">
        <feDropShadow dx="0" dy="16" stdDeviation="14" flood-color="#1C1C1C" flood-opacity="0.18"/>
      </filter>
    </defs>

    <!-- Canvas Background with Luxury Tone -->
    <rect width="480" height="440" fill="url(#bgGrad)"/>
    <rect width="480" height="440" fill="url(#vignette)"/>

    <!-- Royal Rajasthani Corner Filigree Borders -->
    <g stroke="${accentColor}" stroke-width="1.5" fill="none" opacity="0.65">
      <path d="M20 50 L20 20 L50 20 M26 26 L26 44 M44 26 L26 26"/>
      <path d="M460 50 L460 20 L430 20 M454 26 L454 44 M436 26 L454 26"/>
      <path d="M20 390 L20 420 L50 420 M26 414 L26 396 M44 414 L26 414"/>
      <path d="M460 390 L460 420 L430 420 M454 414 L454 396 M436 414 L454 414"/>
      <!-- Soft Watermark Paisley in Background -->
      <path d="M240 80 C270 120, 310 130, 310 170 C310 200, 280 230, 240 230 C200 230, 170 200, 170 170 C170 130, 210 120, 240 80 Z" stroke="${accentColor}" stroke-width="0.75" opacity="0.15"/>
    </g>

    <!-- The Handcrafted Bag Silhouette with Shadow -->
    <g filter="url(#royalShadow)">
      ${bagShape}
    </g>

    <!-- Brand Watermark & Authentic SKU Label -->
    <text x="240" y="415" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" font-weight="600" fill="${primaryColor}" text-anchor="middle" letter-spacing="2.5">CLASERA BAGS · UDAIPUR</text>
    <text x="445" y="420" font-family="'Plus Jakarta Sans', monospace" font-size="9" fill="${accentColor}" text-anchor="end" opacity="0.8">${sku}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Universal Fallback Image in case an external photo fails
 */
export const FALLBACK_IMAGE = createBagSvg({
  type: 'potli',
  title: 'CLASERA Luxury Handcrafted Bag',
  sku: 'CLASERA-HERITAGE',
  primaryColor: '#6D1F2A',
  accentColor: '#C8A96A',
  bagColor: '#52161F',
  secondaryColor: '#DEC28C'
});

/**
 * Single source of truth for all product image URLs.
 * Defaults to bespoke, lightweight luxury SVG illustrations.
 */
export const PRODUCT_IMAGES: Record<number, string> = {
  // 0: Udaipur Banjara Heritage Sling
  0: createBagSvg({
    type: 'sling',
    title: 'Udaipur Banjara Heritage Sling',
    sku: 'CLB-1001',
    primaryColor: '#1A5B5D', // Teal
    accentColor: '#C8A96A',
    bagColor: '#963C24', // Rust
    secondaryColor: '#E2975D'
  }),
  // 1: Mewar Royal Mirror Tote
  1: createBagSvg({
    type: 'tote',
    title: 'Mewar Royal Mirror Tote',
    sku: 'CLB-1002',
    primaryColor: '#6D1F2A', // Royal Crimson
    accentColor: '#C8A96A',
    bagColor: '#52161F',
    secondaryColor: '#F8F5F0'
  }),
  // 2: Kundan & Polki Royal Evening Clutch
  2: createBagSvg({
    type: 'clutch',
    title: 'Kundan & Polki Royal Evening Clutch',
    sku: 'CLB-1003',
    primaryColor: '#8C6D23', // Antique Gold
    accentColor: '#C8A96A',
    bagColor: '#4A3B12',
    secondaryColor: '#FFF3D1'
  }),
  // 3: City Elite Structured Tote
  3: createBagSvg({
    type: 'tote',
    title: 'City Elite Structured Tote',
    sku: 'CLB-1004',
    primaryColor: '#2B2B2B', // Obsidian
    accentColor: '#C8A96A',
    bagColor: '#1F1F1F',
    secondaryColor: '#DEC28C'
  }),
  // 4: Rani Zardozi Bridal Potli Bag
  4: createBagSvg({
    type: 'potli',
    title: 'Rani Zardozi Bridal Potli Bag',
    sku: 'CLB-1005',
    primaryColor: '#6D1F2A', // Crimson Velvet
    accentColor: '#C8A96A',
    bagColor: '#52161F',
    secondaryColor: '#F4E8C1'
  }),
  // 5: Shimmer Soiree Minaudiere
  5: createBagSvg({
    type: 'clutch',
    title: 'Shimmer Soiree Minaudiere',
    sku: 'CLB-1006',
    primaryColor: '#C8A96A',
    accentColor: '#E8D4A2',
    bagColor: '#6D511E',
    secondaryColor: '#FFFFFF'
  }),
  // 6: Gota Patti Festive Potli
  6: createBagSvg({
    type: 'potli',
    title: 'Gota Patti Festive Potli',
    sku: 'CLB-1007',
    primaryColor: '#B87E14', // Marigold Gold
    accentColor: '#C8A96A',
    bagColor: '#8E5F08',
    secondaryColor: '#FFF1C2'
  }),
  // 7: Heritage Lake Pichola Crossbody
  7: createBagSvg({
    type: 'sling',
    title: 'Heritage Lake Pichola Crossbody',
    sku: 'CLB-1008',
    primaryColor: '#A36814', // Mustard Yellow
    accentColor: '#C8A96A',
    bagColor: '#684007',
    secondaryColor: '#DEC28C'
  }),
  // 8: Fateh Sagar Executive Laptop Tote
  8: createBagSvg({
    type: 'tote',
    title: 'Fateh Sagar Executive Laptop Tote',
    sku: 'CLB-1009',
    primaryColor: '#6D1F2A', // Midnight Wine
    accentColor: '#C8A96A',
    bagColor: '#3A1017',
    secondaryColor: '#DEC28C'
  }),
  // 9: Saheliyon Structured Work Satchel
  9: createBagSvg({
    type: 'sling',
    title: 'Saheliyon Structured Work Satchel',
    sku: 'CLB-1010',
    primaryColor: '#5C4033', // Warm Taupe
    accentColor: '#C8A96A',
    bagColor: '#3D2A22',
    secondaryColor: '#DEC28C'
  }),
  // 10: Maharani Velvet Jewelry & Vanity Case
  10: createBagSvg({
    type: 'vanity',
    title: 'Maharani Velvet Jewelry & Vanity Case',
    sku: 'CLB-1011',
    primaryColor: '#6D1F2A', // Deep Plum
    accentColor: '#C8A96A',
    bagColor: '#4A131C',
    secondaryColor: '#F4E8C1'
  }),
  // 11: Udaivilas Compact Travel Cosmetic Organizer
  11: createBagSvg({
    type: 'vanity',
    title: 'Udaivilas Compact Travel Cosmetic Organizer',
    sku: 'CLB-1012',
    primaryColor: '#A45D5D', // Rose Gold Shimmer
    accentColor: '#C8A96A',
    bagColor: '#683636',
    secondaryColor: '#F8F5F0'
  }),
  // 12: Rajputana Zari Slim Accordion Wallet
  12: createBagSvg({
    type: 'wallet',
    title: 'Rajputana Zari Slim Accordion Wallet',
    sku: 'CLB-1013',
    primaryColor: '#B8860B', // Gold Brocade
    accentColor: '#C8A96A',
    bagColor: '#6B4E03',
    secondaryColor: '#FFF4D0'
  }),
  // 13: Havelis Royal Tri-Fold Coin & Card Purse
  13: createBagSvg({
    type: 'wallet',
    title: 'Havelis Royal Tri-Fold Coin & Card Purse',
    sku: 'CLB-1014',
    primaryColor: '#6D1F2A', // Wine Plum
    accentColor: '#C8A96A',
    bagColor: '#4D141D',
    secondaryColor: '#E2C792'
  }),
  // 14: Kutch-Banjara Coin Work Jhola Bag
  14: createBagSvg({
    type: 'tote',
    title: 'Kutch-Banjara Coin Work Jhola Bag',
    sku: 'CLB-1015',
    primaryColor: '#8B3A22', // Multi Rust
    accentColor: '#C8A96A',
    bagColor: '#5C2213',
    secondaryColor: '#E9A075'
  }),
  // 15: Hathipole Kathputli Embroidered Satchel
  15: createBagSvg({
    type: 'sling',
    title: 'Hathipole Kathputli Embroidered Satchel',
    sku: 'CLB-1016',
    primaryColor: '#6D1F2A', // Royal Crimson
    accentColor: '#C8A96A',
    bagColor: '#50141D',
    secondaryColor: '#F6E5B8'
  })
};

export function getProductImage(productId: number): string {
  return PRODUCT_IMAGES[productId] || FALLBACK_IMAGE;
}
