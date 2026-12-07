/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ContactFormInput, WholesaleFormInput, CartItem, Product } from '../types.ts';
import { SITE_CONFIG } from '../data/site.ts';

/**
 * Validates Indian 10-digit phone number starting with 6, 7, 8, or 9
 */
export function validateIndianPhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '');
  return /^[6-9]\d{9}$/.test(cleaned);
}

/**
 * Formats a single product order inquiry for WhatsApp
 */
export function getProductWhatsAppUrl(product: Product, selectedColor: string, quantity: number = 1): string {
  const message = [
    `*नमस्ते CLASERA BAGS, I want to order this handbag:*`,
    ``,
    `👜 *Product:* ${product.name}`,
    `🏷️ *SKU:* ${product.sku}`,
    `🎨 *Color:* ${selectedColor}`,
    `🔢 *Quantity:* ${quantity}`,
    `💰 *Price:* ₹${(product.salePrice * quantity).toLocaleString('en-IN')} (MRP: ₹${(product.mrp * quantity).toLocaleString('en-IN')})`,
    ``,
    `📍 Please share delivery availability & payment options.`
  ].join('\n');

  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats entire Cart order summary for 1-tap WhatsApp order dispatch
 */
export function getCartWhatsAppUrl(
  items: CartItem[],
  subtotal: number,
  discount: number,
  shipping: number,
  total: number,
  promoCode?: string
): string {
  const itemLines = items.map((item, index) => {
    return `${index + 1}. *${item.product.name}* (${item.product.sku})\n   • Color: ${item.selectedColor} | Qty: ${item.quantity}\n   • Amount: ₹${(item.product.salePrice * item.quantity).toLocaleString('en-IN')}`;
  });

  const lines = [
    `*🛍️ NEW ORDER INQUIRY — CLASERA BAGS*`,
    `Handcrafted in Udaipur, Rajasthan`,
    `----------------------------------------`,
    ...itemLines,
    `----------------------------------------`,
    `*Items Subtotal:* ₹${subtotal.toLocaleString('en-IN')}`,
    discount > 0 ? `*Promo Discount (${promoCode}):* -₹${discount.toLocaleString('en-IN')}` : null,
    `*Shipping:* ${shipping === 0 ? 'FREE (Orders above ₹1,999)' : `₹${shipping}`}`,
    `*Total Payable:* ₹${total.toLocaleString('en-IN')}`,
    `----------------------------------------`,
    `Kindly confirm delivery timeline for pan-India shipping.`
  ].filter(Boolean);

  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * General contact inquiry submission handler
 * Easily swappable with Formspree or EmailJS
 */
export async function submitContactInquiry(data: ContactFormInput): Promise<{ success: boolean; whatsappUrl: string }> {
  // Simulate network dispatch delay for realistic UI feedback
  await new Promise((resolve) => setTimeout(resolve, 600));

  const message = [
    `*📩 NEW INQUIRY — CLASERA BAGS*`,
    `*Name:* ${data.name.trim()}`,
    `*Phone:* ${data.phone.trim()}`,
    data.email ? `*Email:* ${data.email.trim()}` : null,
    `*Enquiry Type:* ${data.enquiryType}`,
    `*Message:* ${data.message.trim()}`
  ].filter(Boolean).join('\n');

  const whatsappUrl = `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
  return { success: true, whatsappUrl };
}

/**
 * Wholesale B2B inquiry submission handler
 */
export async function submitWholesaleInquiry(data: WholesaleFormInput): Promise<{ success: boolean; whatsappUrl: string }> {
  // Simulate network dispatch delay
  await new Promise((resolve) => setTimeout(resolve, 600));

  const message = [
    `*👑 WHOLESALE B2B INQUIRY — CLASERA BAGS*`,
    `*Contact Person:* ${data.name.trim()}`,
    `*Business Name:* ${data.businessName.trim()}`,
    `*City / Market:* ${data.city.trim()}`,
    `*Phone:* ${data.phone.trim()}`,
    data.email ? `*Email:* ${data.email.trim()}` : null,
    `*Estimated Quantity:* ${data.estimatedQuantity} (MOQ 6 pcs)`,
    `*Details / Catalog Request:* ${data.message.trim()}`
  ].filter(Boolean).join('\n');

  const whatsappUrl = `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
  return { success: true, whatsappUrl };
}
