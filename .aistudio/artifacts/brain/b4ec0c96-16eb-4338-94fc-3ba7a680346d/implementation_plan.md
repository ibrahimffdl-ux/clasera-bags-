# CLASERA BAGS — Royal Heritage Luxury Storefront

Build a high-performance, multi-page luxury storefront for CLASERA BAGS, handcrafted in Udaipur, Rajasthan. The digital flagship combines Royal Mewari heritage aesthetics (Soft Fawn gold accents, Wine Plum velvet hues, Parchment backgrounds, and authentic line-art paisley motifs) with modern e-commerce interactions, 1-tap WhatsApp order dispatch, and 100% truthful brand representations.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> The following user preferences were confirmed during clarification and are locked into the architecture:

- **WhatsApp Order Flow**: Configured for **Quick 1-tap WhatsApp order dispatch**. The cart and PDP format complete order summaries (product titles, SKU, selected color variant, quantity, price breakdowns, and applied promo codes) directly into a URL-encoded `wa.me/916376880554` link, with an optional notes field.
- **Style Finder Placement**: Integrated as an **interactive heritage quiz section on the Home page** with instant style matches, and replicated as a **quick occasion/vibe filter modal** on the Collection (Shop) page.
- **Design Aesthetic**: Balanced royal heritage with clean modern luxury spacing—using soft fawn gold lines, delicate Mewari floral vine SVGs, refined serif headers, and airy breathing room (no cluttered flash-sale UI or generic AI slop).

---

## 1. Overview & Core Concept

- **What It Does**: A complete multi-page web boutique showcasing CLASERA’s handcrafted ladies' handbags across 10 curated categories (Bridal Potli, Traditional Rajasthani, Metal & Kundan, Banjara, Slings, Totes, Partywear, Office, Vanity Organizers, Wallets & Purses).
- **Target Audience**: Discerning women, wedding attendees, bridal parties, and retail/wholesale boutique buyers seeking authentic Indian luxury accessories handcrafted in Hatipole, Udaipur.
- **Key Value**: Direct-from-artisan luxury pricing, pan-India delivery, instant WhatsApp ordering without forced account logins or third-party payment gateways, and transparent wholesale terms (MOQ 6 pieces).

---

## 2. User Experience & Visual Design

### Key User Flows
1. **Exploration & Discovery**: Visitors enter the full-screen hero with animated Lumiare/Playfair typography and line-art paisley vines. They can explore curated bestsellers, craftsmanship stories, or take the 2-step Style Finder Quiz (Occasion $\to$ Vibe) to find matching bags.
2. **Collection Browsing & Filtering**: Visitors navigate to `/collection` with URL-synced category chips, dynamic search (debounced), sort options, and skeleton loaders. Quick-view modals allow rapid previewing without navigating away.
3. **Product Detail & Customization**: `/product/:id` offers an image gallery with zoom, color swatch selection, dimensions, material specs, SKU reference, pincode format validator, and dual actions: "Add to Bag" and "Order on WhatsApp".
4. **Frictionless Bag & Checkout**: Slide-out cart drawer tracks free-shipping progress (threshold ₹1,999, flat ₹80 otherwise), validates promo codes (`WELCOME10` for 10% off, `CLASERA100` for ₹100 flat off), and dispatches the entire cart to WhatsApp in 1 tap.
5. **Brand Heritage & Artisan Transparency**: `/about` shares the Hatipole, Udaipur origins and interactive artisan craftsmanship tabs (Thikri mirror work, Zardozi, Kundan/Polki, Banjara quilting), complemented by a masonry review wall of the 5 authentic Google reviews.
6. **Wholesale & Inquiries**: `/wholesale` provides clear B2B terms (MOQ 6 pcs, custom branding, wholesale tiers) and a validated inquiry form that submits directly to WhatsApp. `/contact` includes direct contact channels and an embedded Google Map of Hatipole, Udaipur.

### Visual Identity & Theme
- **Color Tokens**:
  - Primary: **Wine Plum** (`#6D1F2A`) — deep royal wine for primary actions, headlines, and prominent brand accents.
  - Accent / Borders: **Soft Fawn** (`#C8A96A`) — warm metallic gold for dividers, fine line art, borders, and badge text.
  - Neutral Background: **Parchment** (`#F8F5F0`) — warm luxury paper background for all pages and drawers.
  - Text: **Carbon Black** (`#1C1C1C`) — deep charcoal for primary reading legibility (WCAG AA compliant).
- **Typography**:
  - Headings & Logo: `Lumiare` with fallback to `Playfair Display`, `Cormorant Garamond`, `Georgia, serif`.
  - Body & UI: `Plus Jakarta Sans` with fallback to `system-ui, sans-serif`.
  - Prices & Numbers: Tabular figures (`font-variant-numeric: tabular-nums`).
- **Motif & Line Art**:
  - Custom hand-drawn inline SVG Mewari paisleys, jali lattice dividers, and floral vines in Soft Fawn line art.
  - Zero broken images: Every product renders an ultra-crisp luxury SVG illustration featuring the selected color swatch, metallic clasps, and royal Indian embroidery patterns, with image fallback handlers.

---

## 3. Key Product Decisions & Trade-Offs

- **HashRouter over BrowserRouter**:
  - *Chosen Approach*: `HashRouter` (`/#/collection`, `/#/product/1`).
  - *Why*: Ensures seamless direct navigation and page reloads on static hosts, preview sandboxes, and CDN hosting without server rewrite requirements.
- **Client Storage Architecture**:
  - *Chosen Approach*: Local storage wrapped in resilient `try/catch` handlers for Cart and Wishlist with reactive custom hooks.
  - *Why*: Privacy-friendly, instant response time, and 100% resilient if cookies or third-party storage are blocked in incognito or sandboxed iframes.
- **Order Dispatch via WhatsApp Integration**:
  - *Chosen Approach*: WhatsApp Web and Mobile direct deep-link formatting (`https://wa.me/916376880554?text=...`) cleanly isolating submit helpers in `/src/lib/submit.ts`.
  - *Why*: Matches genuine Indian boutique retail workflows, eliminates friction from payment gateways, and allows personalized concierge order confirmation.
- **Zero Hallucination Policy**:
  - *Chosen Approach*: Only the 5 authentic Google reviews in `/src/data/reviews.ts` are shown with real names and verbatim text. Star rating counts and average ratings in `/src/data/site.ts` default to null/hidden.

---

## 4. Technical Architecture & Data Strategy

```
┌────────────────────────────────────────────────────────────────────────┐
│                              App Root                                  │
│                   HashRouter + ScrollToTop                             │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
    ┌───────────────────────────────┼───────────────────────────────┐
    ▼                               ▼                               ▼
┌──────────────────┐    ┌──────────────────────┐    ┌──────────────────┐
│   Navigation     │    │   Page View Router   │    │  Global Drawers  │
│  - Top Bar (3-Z) │    │  - / (Home)          │    │  - Cart Drawer   │
│  - Announcement  │    │  - /collection       │    │  - Wishlist      │
│  - Mobile Bottom │    │  - /product/:id      │    │  - Quick View    │
│  - WhatsApp FAB  │    │  - /about            │    │  - Toast System  │
└──────────────────┘    │  - /wholesale        │    └──────────────────┘
                        │  - /contact          │
                        │  - /policies         │
                        │  - * (404 Not Found) │
                        └──────────┬───────────┘
                                   │
                ┌──────────────────┴──────────────────┐
                ▼                                     ▼
     ┌──────────────────────┐              ┌──────────────────────┐
     │   Local Data Layer   │              │   State Management   │
     │ - site.ts            │              │ - useCart (storage)  │
     │ - products.ts (16)   │              │ - useWishlist        │
     │ - reviews.ts (5)     │              │ - URL search params  │
     │ - images.ts (SVGs)   │              │ - Toast notifications│
     └──────────────────────┘              └──────────────────────┘
```

### Component & Page Hierarchy
- **Pages**:
  - `Home`: Hero with staggered typography, announcement ticker, bestsellers carousel, Style Finder Quiz, craftsmanship spotlight, 5-star Google review slider, wholesale card, Instagram grid (`@claserabags`), and footer CTA.
  - `Collection`: Search with debouncing, category filter tabs (all 10 categories guaranteed $\ge 2$ products), price sort, grid/skeleton view, and quick-add affordances.
  - `ProductDetail`: Dynamic route `/product/:id`, multi-view gallery, color selector, quantity stepper, dimension tags, pincode validation, WhatsApp order CTA, and related products carousel.
  - `About`: Udaipur heritage narrative, 4 artisan craft interactive tabs (Thikri, Zardozi, Kundan/Polki, Banjara), process milestones, and reviews masonry grid.
  - `Wholesale`: B2B catalog request, MOQ 6 pcs terms, margin benefits, 4-step ordering guide, and inquiry form.
  - `Contact`: Validated inquiry form (phone 10-digit check starting 6-9), direct call/WhatsApp/Instagram links, and embedded Google Maps iframe for 72 Hatipole, Udaipur.
  - `Policies`: Smooth accordion tabs for Shipping (pan-India, free above ₹1,999), Returns (7-day handcrafted exchange policy), and Privacy.
  - `NotFound`: Royal 404 page with navigation to Home and Collection.

### Interactive State & Validation Flow
1. **Promo Code Engine**:
   - `WELCOME10`: 10% discount off bag subtotal.
   - `CLASERA100`: ₹100 flat discount off bag subtotal.
   - Invalid code feedback with instant error dismissal.
2. **Free Shipping Progress Bar**:
   - Calculates `threshold (₹1,999) - subtotal`. Displays visual gold bar and dynamic remainder indicator.
3. **Reviews Translation Toggle**:
   - Reviews 3 (Meena Dangi) and 5 (Pooja) include an inline toggle between original Hindi-English transcript and English translation.
4. **Accessibility & Responsive Polish**:
   - Focus trap on drawers and modals, Escape key handlers, mobile bottom bar with iOS safe-area-inset padding, and `prefers-reduced-motion` fallbacks.
