# Southern Grace Wellness — Harlingen, TX Website

**Live Preview:** https://southern-grace-wellness.southerngracewellness.workers.dev

A fast, zero-PHI, bilingual (**English / Spanish**) storefront built with **Astro + TypeScript + Tailwind CSS v4** and deployed to **Cloudflare Workers Static Assets** for **Southern Grace Wellness** in Harlingen, Texas (Rio Grande Valley).

## Highlights & Architecture

- **Zero-JS Static Output by Default (Astro):** Compiles to lightweight static HTML for near-instant load times and strong local SEO Core Web Vitals.
- **Quiet Luxury Editorial Design System ([`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md)):** Warm ivory, matte espresso, brushed brass, and botanical accents matching the real Bell Street studio—sharp architectural corners, print-style spa pricing menus, and zero template clutter.
- **Zero-PHI Storefront & Config-Driven Booking ([`src/config/site.ts`](src/config/site.ts)):** Launches with direct one-tap **Call / Text the Owner** scheduling and includes a single-line config toggle (`booking.mode = 'vagaro'`) to scale into online Vagaro booking anytime.
- **Data-Driven Catalogs:**
  - **Services & Transparent Pricing** ([`src/data/services.ts`](src/data/services.ts)): Extended 1–2 hour Signature HydraFacials, Red Light Therapy sessions & packs, and complimentary supplement walkthroughs.
  - **Supplements & Protein Shelf** ([`src/data/products.ts`](src/data/products.ts)): Stocked **Pure Encapsulations®** vitamins and **Earth Fed Muscle®** grass-fed protein tubs with brand filtering and one-tap SMS reservation.
  - **Auto-Expiring Seasonal Specials** ([`src/data/promotions.ts`](src/data/promotions.ts)): Every offer supports an `active` flag and `validUntil` ISO date so expired specials automatically hide on build.
  - **Independent Suite Partners** ([`src/data/partners.ts`](src/data/partners.ts)): Cleanly highlights in-house independent specialists (Sonographer & Lash Artist) while maintaining clear operational separation.
- **Bilingual SEO (`en` / `es`):** Localized routes (`/services` ↔ `/es/servicios`, `/products` ↔ `/es/productos`, etc.), `hreflang` alternates, XML sitemap (`@astrojs/sitemap`), and `HealthAndBeautyBusiness` JSON-LD structured data for Harlingen & RGV cities.

---

## Project Structure

```text
src/
├── config/site.ts        # Business info, hours, reviews, compliance notices, Vagaro toggle
├── data/
│   ├── services.ts       # HydraFacial, Red Light Therapy & Consultations pricing (EN/ES)
│   ├── products.ts       # Pure Encapsulations® & Earth Fed Muscle® catalog (EN/ES)
│   ├── promotions.ts     # Seasonal specials with automatic expiration (EN/ES)
│   └── partners.ts       # Independent studio suite specialists (EN/ES)
├── i18n/                 # Typed English/Spanish UI copy & localized route mapping
├── components/           # Header, Footer, PromoBanner, MobileActionBar, JsonLd
├── layouts/BaseLayout.astro
├── views/                # Shared DRY page views rendered by both EN and ES routes
└── pages/                # English (/) and Spanish (/es/) static routes
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:4321)
npm run dev

# Run TypeScript & Astro diagnostics
npm run check

# Build production static site into dist/
npm run build
```

---

## Deployment (Cloudflare Pages or Vercel)

1. Connect this GitHub repository to **Cloudflare Pages** or **Vercel**.
2. Set build command to `npm run build` and output directory to `dist`.
3. Attach the custom domain (automatic HTTPS/SSL).
4. Submit `/sitemap-index.xml` in **Google Search Console** and update the **Google Business Profile** website link.
