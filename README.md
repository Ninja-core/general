# Raja kaliveer Enterprises — Mandir & Dargah Religious Essentials (Jammu)

Inclusive e-commerce catalogue storefront for **Raja kaliveer Enterprises**, located at **Add. Swankha, Near Kabir Mandir, Swankha, Jammu & Kashmir** (`+91 94191 88320`). Built with **React 19**, **TypeScript**, **Vite 8**, **Tailwind CSS v4**, and **React Router v7**.

## Quick Start

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check and build production bundle
npm run build

# Run linter
npm run lint

# Preview production build
npm run preview
```

## Key Features
- **Single Brand Constant:** Shop name is centralized in `export const ShahAli = 'Raja kaliveer Enterprises'` inside `src/config/shopConfig.ts`.
- **Mandir & Dargah Equal Showcase:** Dedicated Shop-by-Faith split banners, curated collections, and separate packing assurances.
- **BrajMart-Inspired Catalogue UX:** Dismissible announcement bar, sticky search header with live autocomplete, horizontally scrollable category strip with `All` mega-menu, 5/4/3/2 responsive product grids, bottom-sheet mobile filters, slide-up cart drawer, and full-screen quick view.
- **Local Persistence & WhatsApp Checkout:** Cart, wishlist, and order records persist in `localStorage`. Supports COD, UPI, direct WhatsApp order formatting, and local Order ID + phone tracking (`/track-order`).
- **SEO & Accessibility:** Per-route metadata, `LocalBusiness` & `Product` JSON-LD, `public/sitemap.xml`, `public/robots.txt`, keyboard focus styles, and `prefers-reduced-motion` support.

## Images

Images live in `public/images/` and keep their original formats. Always reference an image using the exact extension present on disk. `src/config/images.ts` exports `IMAGE_BASE_PATH` and `webpImage()`; the helper preserves an explicit extension and defaults to `.webp` when omitted:

```ts
import { webpImage } from './config/images';

webpImage('attar/amber-attar-10ml');
// → /images/attar/amber-attar-10ml.webp
```

1. Add the image to the matching folder (`attar`, `categories`, `banners`, `hero`, `blog`, and so on) without converting or deleting other image files.
2. Reference its exact path and extension in product data or components. `npm run check:images` checks image references; the build prints a warning if any are missing.

The social image is `public/images/brand/og-share.jpg`; keep its `.jpg` reference. The site icon is `public/favicon.svg`.

## How to Add a New Product

1. **Add Product Image:** Place an `800x800` WebP image inside `public/images/<category-folder>/` (e.g. `public/images/attar/amber-attar-10ml.webp`).
2. **Edit `src/data/products.json`:** Append a JSON object following this schema (`discountPercent` is auto-computed at runtime in `src/data/products.ts` from `mrp` and `price`, though you can include it as well):

```json
{
  "id": "attar-08",
  "slug": "amber-attar-10ml",
  "name": "Pure Amber Attar – Alcohol-Free (10 ml)",
  "category": "Attar & Itr",
  "subCategory": "Oud",
  "faith": "Both",
  "price": 249,
  "mrp": 329,
  "rating": 4.8,
  "reviewCount": 42,
  "badge": "New",
  "sizes": ["6 ml", "10 ml"],
  "variants": [
    { "label": "6 ml", "price": 169, "mrp": 219 },
    { "label": "10 ml", "price": 249, "mrp": 329 }
  ],
  "shortDescription": "Warm resinous amber attar in an alcohol-free oil base.",
  "description": "Full description shown on the product detail page and quick-view sheet.",
  "image": "/images/attar/amber-attar-10ml.webp",
  "alt": "Descriptive alt text for accessibility",
  "stock": 30,
  "tags": ["attar", "amber", "alcohol-free", "eid"],
  "codAvailable": true
}
```

3. **Verify:** Run `npm run build` and `npm run lint`.

## Private Business Plan
Internal budgeting, wholesale margins, supplier contacts, and Jammu freight planning live in `/docs/business-plan.md`, which is gitignored and excluded from the public frontend bundle.
