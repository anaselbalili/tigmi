# TIGMI — Project context

Quick-reference context for anyone (human or AI agent) working on this repo.
Full spec: [CAHIER_DES_CHARGES.md](./CAHIER_DES_CHARGES.md). Last audit: 2026-12-03.

## What it is
French-language e-commerce storefront for handcrafted Moroccan goods (furniture, lighting,
decor, leather). Portfolio project. V1 = no online payment: checkout sends an *order request*
that the team confirms by WhatsApp/e-mail.

## Where it lives
- Working copy: `~/Projects/tigmi` (copied from the external NTFS drive
  `/Volumes/New Volume/TIGMI/tigmi`, which macOS mounts **read-only**: do not work there).
- Remote: `github.com/anaselbalili/tigmi` (branch `master`).
- Git config set locally: `core.fileMode=false`, `core.autocrlf=input` (the repo came from
  Windows/NTFS: otherwise every file shows as modified).

## Stack
Next.js **16.2.4** (App Router, Turbopack) · React 19.2 · TypeScript 5 · Tailwind CSS v4 ·
Zustand 4 · framer-motion 12 · lucide-react. No database, no auth, no tests.
⚠️ Next 16 has breaking changes: read `node_modules/next/dist/docs/` before using an API (see `AGENTS.md`).

## Commands
```bash
npm ci            # required: the old node_modules was installed on another OS
npm run dev       # http://localhost:3000
npm run build     # passes (2026-12-03)
npm run lint      # clean (Lot 0, 2026-12-03)
```

## Layout
```
src/
  app/
    layout.tsx              root layout, fonts (Cormorant, Inter, Prata, Playfair), pattern bg
    LayoutClient.tsx        Navbar + CartDrawer + OrderModal (client)
    page.tsx                home: stacks the *Section.tsx components below
    HeroSection, AboutSection(#our-story), HarmonySection(#section-harmonie, 4 linked material circles),
    ArtisantSection(#artisant, video modal),
    CategoriesSection(#categories), HeritageCollectionSection(#heritage-collection),
    ExperienceTigmiSection(#experience-tigmi, testimonial carousel; data in lib/testimonials.ts, placeholders),
    InstagramSection, Footer(#footer)
    -- disabled in page.tsx: FavoritesSection, FeaturedProducts, WhyUs, Testimonials, Newsletter(#contact)
    product-pages/page.tsx  catalogue (4 collections × 4 cards, hardcoded)
    produits/[id]/page.tsx  product detail (client component, reads HERITAGE_ITEMS)
    cart-page.tsx           NOT a route (orphan file)
    api/order/route.ts      POST: only console.logs the payload
  components/  Button, CartDrawer, CartItem, Navbar, OrderModal, ProductCard, Reveal (animations)
  lib/
    cartStore.ts            Zustand: cart (in-memory only) + favorites (localStorage 'tigmi-favorites')
    heritageProducts.ts     the 4 real products (heritage-1..4), FR copy, images /product1-4.svg
    data.ts                 6 legacy EN demo products, images missing: only used by FavoritesSection
  types/index.ts            Product, CartItem, OrderFormData, CartStore
public/                     ~11 MB (harmonie/ and experience/ hold transparent cut-outs): photos are WebP (2x display size), v1F.mp4 is 720p (9.5 MB).
                            Figma exports with embedded bitmaps must be converted to WebP, never committed as .svg
```

## Design tokens
Brown `#944C22`, dark brown `#582913`, burgundy `#9D1A2A`, sand `#FAF8F5`, border `#E6B79C`,
footer `#231812`, accent `#D9773E`. Arch cards: `rounded-t-[220px] rounded-b-[22px]`.
Tailwind v4 theme lives in `globals.css` (`@theme inline`); `tailwind.config.ts` is legacy v3-style.

## Conventions / decisions
- UI language: **French** (fix the leftover English in cart and order flows).
- Prices in MAD (EUR secondary). Server must recompute totals from product IDs.
- One product source of truth (merge `data.ts` into `heritageProducts.ts` → `lib/products.ts`).
- Nav links must be absolute (`/#our-story`) so they work from every page.

## Known issues (top)
See §9 of the cahier des charges for all 21. The blocking ones:
1. Orders go nowhere (`console.log`), yet the UI tells the customer it was e-mailed.
2. Dead links (Hero CTA, Favoris, Contact); `/panier` doesn't exist; cart not persisted.

## Roadmap
Lot 0 cleanup ✅ → Lot 1 data & navigation → Lot 2 cart & real order delivery →
Lot 3 polish (FR, responsive, a11y, SEO) → Lot 4 Vercel deploy + portfolio README.
