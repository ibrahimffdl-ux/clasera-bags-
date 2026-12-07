/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const SITE_CONFIG = {
  brandName: 'CLASERA',
  brandFullName: 'CLASERA BAGS',
  tagline: 'Where Traditional Meets Elegance',
  theme: 'Royal Heritage',
  origin: 'Handcrafted in Udaipur, Rajasthan',
  
  // Real Business Contacts
  phoneDisplay: '+91 63768 80554',
  phoneCall: '+916376880554',
  whatsappNumber: '916376880554',
  whatsappBaseUrl: 'https://wa.me/916376880554',
  
  // Official Instagram
  instagramHandle: '@claserabags',
  instagramUrl: 'https://www.instagram.com/claserabags',
  
  // Store Physical Address
  address: {
    line1: '72, Inside Hatipole',
    city: 'Udaipur',
    state: 'Rajasthan',
    pincode: '313001',
    country: 'India',
    full: '72, Inside Hatipole, Udaipur, Rajasthan 313001, India'
  },

  // Shipping Rules
  freeShippingThreshold: 1999,
  flatShippingRate: 80,
  
  // Wholesale Rules
  wholesaleMOQ: 6,

  // Promo Codes
  promoCodes: {
    WELCOME10: {
      code: 'WELCOME10',
      type: 'percentage' as const,
      value: 10,
      description: '10% off your entire order'
    },
    CLASERA100: {
      code: 'CLASERA100',
      type: 'flat' as const,
      value: 100,
      description: '₹100 flat off your order'
    }
  },

  // Google Reviews Configuration (Strictly truthful: hide if empty or null)
  // Set these once official Google Business profile links and counts are verified
  googleReviewsUrl: '', // e.g. "https://maps.google.com/?cid=..."
  googleRating: null as number | null, // e.g. 4.9
  googleReviewCount: null as number | null, // e.g. 84
} as const;
