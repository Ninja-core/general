# ShahAli — Mandir & Dargah Religious Essentials (Jammu)

Inclusive e-commerce catalogue storefront for **ShahAli**, located at **Add. Swankha, Near Kabir Mandir, Swankha, Jammu & Kashmir** (`+91 94191 88320`). Built with **React 19**, **TypeScript**, **Vite 8**, **Tailwind CSS v4**, and **React Router v7**.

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
- **Single Brand Constant:** Shop name is centralized in `export const ShahAli = 'ShahAli'` inside `src/config/shopConfig.ts`.
- **Mandir & Dargah Equal Showcase:** Dedicated Shop-by-Faith split banners, curated collections, and separate packing assurances.
- **BrajMart-Inspired Catalogue UX:** Dismissible announcement bar, sticky search header with live autocomplete, horizontally scrollable category strip with `All` mega-menu, 5/4/3/2 responsive product grids, bottom-sheet mobile filters, slide-up cart drawer, and full-screen quick view.
- **Local Persistence & WhatsApp Checkout:** Cart, wishlist, and order records persist in `localStorage`. Supports COD, UPI, direct WhatsApp order formatting, and local Order ID + phone tracking (`/track-order`).
- **SEO & Accessibility:** Per-route metadata, `LocalBusiness` & `Product` JSON-LD, `public/sitemap.xml`, `public/robots.txt`, keyboard focus styles, and `prefers-reduced-motion` support.

## Images

Catalogue photos live in `public/images/` and are served as **WebP** only. `src/config/images.ts` exports `IMAGE_BASE_PATH` and `webpImage()`, so a new file only needs its WebP name:

```ts
import { webpImage } from './config/images';

webpImage('attar/amber-attar-10ml');
// → /images/attar/amber-attar-10ml.webp
```

1. Drop a `.png`, `.jpg`, or `.jpeg` into the matching folder (`attar`, `categories`, `banners`, `hero`, `blog`, and so on). Product and category art is resized so the longest side is at most 1200px. Banners and hero frames are capped at 1920px wide. Nothing is upscaled.
2. Run `npm run images`. That writes a sibling `.webp` (quality 82) and removes the original. PNGs that actually use transparency are encoded as lossless WebP. An existing `.webp` is left alone unless it is over 300 KB.
3. Point product JSON or components at that name with `webpImage()` (or a `/images/.../*.webp` path in JSON).
4. `npm run build` runs `prebuild`, which fails if a `.png`, `.jpg`, or `.jpeg` shows up in the image folders.

These files stay in their original format because browsers and crawlers still ask for them: `favicon.ico`, `apple-touch-icon.png`, the 192 and 512 PNG icons named in a web manifest, and `public/images/brand/og-share.png`. Social tags use `og-share.jpg`, which the converter writes beside that PNG. The site icon itself is `public/favicon.svg`.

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
