/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProductCategory =
  | 'Bridal Potli Bags'
  | 'Traditional Rajasthani Bags'
  | 'Metal and Kundan Bags'
  | 'Banjara Bags'
  | 'Sling Bags'
  | 'Tote Bags'
  | 'Partywear Bags'
  | 'Office Bags'
  | 'Vanity Bags and Organizers'
  | 'Wallets and Purses';

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  mrp: number;
  salePrice: number;
  sku: string;
  colors: string[];
  description: string;
  material: string;
  dimensions: string;
  stock: number;
  isBestseller?: boolean;
  isNewArrival?: boolean;
}

export interface CartItem {
  product: Product;
  selectedColor: string;
  quantity: number;
}

export interface Review {
  id: number;
  author: string;
  source: 'Google Review';
  stars: number;
  text: string;
  englishTranslation?: string;
}

export interface ContactFormInput {
  name: string;
  phone: string;
  email?: string;
  enquiryType: 'Retail' | 'Wholesale' | 'Custom order';
  message: string;
}

export interface WholesaleFormInput {
  name: string;
  businessName: string;
  city: string;
  phone: string;
  email?: string;
  estimatedQuantity: string;
  message: string;
}
