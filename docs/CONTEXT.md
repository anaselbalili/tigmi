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
    layout.tsx              root layout (lang="fr", fonts, pattern bg, title template "%s | TIGMI")
    LayoutClient.tsx        Navbar + main + Footer + CartDrawer + OrderModal (client)
    page.tsx                home: HeroSection, AboutSection(#our-story), HarmonySection, ArtisantSection(#artisant),
                            CategoriesSection(#categories), HeritageCollectionSection, ExperienceTigmiSection, InstagramSection
    boutique/page.tsx       shop, server component, filter via ?categorie=mobilier|decoration|luminaire|maroquinerie
    produits/[id]/          page.tsx (SSG via generateStaticParams, dynamicParams=false, metadata)
                            + ProductDetail.tsx (client: gallery, qty, colour, add to cart, order)
    panier/  favoris/       cart and favourites pages (client views)
    contact/page.tsx        channels from lib/site.ts (email/WhatsApp hidden until filled in)
    not-found.tsx           French 404
    api/order/route.ts      POST: Zod validation, prices recomputed from lib/products, honeypot, rate limit,
                            order number; delivery in lib/orderDelivery.ts (Resend e-mail, .orders/ in dev, wa.me link);
                            503 in production when no channel is configured (never a fake success)
    api/newsletter/route.ts POST: e-mails the sign-up to ORDER_EMAIL_TO (dev: .orders/newsletter.jsonl)
  components/  Navbar, Footer, CartDrawer, CartItem, OrderModal, ProductArchCard (shared card), Button, Reveal
  lib/
    products.ts             SINGLE SOURCE of products + CATEGORIES + helpers (getProduct, formatMAD...)
    cartStore.ts            Zustand: cart lines keyed by product+colour + favourites, both in localStorage
                            (cart saved as ids only, rebuilt from the catalogue; synced across tabs)
    order.ts                shared Zod schemas + server pricing + order id (TG-YYMMDD-XXXX)
    site.ts                 contact details (TODO: real email / WhatsApp)
    testimonials.ts         home carousel reviews (placeholders)
next.config.ts              308 redirect /product-pages -> /boutique
```

## Design tokens
Brown `#944C22`, dark brown `#582913`, burgundy `#9D1A2A`, sand `#FAF8F5`, border `#E6B79C`,
footer `#231812`, accent `#D9773E`. Arch cards: `rounded-t-[220px] rounded-b-[22px]`.
Tailwind v4 theme lives in `globals.css` (`@theme inline`), including the `tigmi-*` brand colours (the old v3 `tailwind.config.ts` was never read and has been removed). Breakpoints checked: 320, 375, 768, 1024, 1280, 1440.

## Conventions / decisions
- UI language: **French** (fix the leftover English in cart and order flows).
- Prices in MAD (EUR secondary). Server must recompute totals from product IDs.
- One product source of truth: `lib/products.ts`. Product id = URL slug.
- Nav links must be absolute (`/#our-story`) so they work from every page.

## Security
- Headers in `next.config.ts`: CSP without nonces (keeps pages static; `'unsafe-eval'` only in dev), HSTS (prod),
  X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, COOP; `poweredByHeader: false`; API `no-store`.
- Zod is imported from `@/lib/zod` (jitless, so it never probes `new Function` against the CSP).
- API guards in `lib/http.ts`: same-origin check, JSON content-type, body size cap; `lib/rateLimit.ts` (in-memory).
- Reservations: `lib/reservations.ts` (postgres.js, tables auto-created), labels in `lib/orderMode.ts`, saved by
  `/api/order`. `/admin` uses `lib/adminAuth.ts` (signed, HttpOnly cookie limited to `/admin`); every Server Action
  in `app/admin/actions.ts` must call `requireAdmin()`. "Prévenir" opens a link and marks the line on click:
  the site cannot know whether the message was really sent.
- Contact form: `lib/contact.ts` (schema shared with `components/ContactForm.tsx`) → `/api/contact`.
  `notifyOwner()` and `saveLocally()` in `lib/orderDelivery.ts` are shared by contact and newsletter.
- Prices: `priceMAD` in `lib/products.ts` (market survey, see spec §11); `priceEUR` is derived from `MAD_PER_EUR`.
- `/.orders/` (dev order copies, personal data) and `.env*` are git-ignored; `.env.example` is tracked.

## Motion & overlays
- Above-the-fold entrances are CSS (`.animate-enter`, `FadeUpHero`, `app/template.tsx`) so content paints without
  waiting for JS (LCP). Below the fold: framer-motion `FadeUp`/`ScaleFade` (whileInView).
- `Reveal.tsx` also has `ImageReveal` (clip-path curtain + zoom settle; `radius` prop) and `Stagger`/`StaggerItem`/
  `staggerItem` (children revealed in sequence). A section using `motion.*` directly must be `'use client'`.
- Careful with `aspect-*` + `min-h-*` together: the min height widens the box (caused a 614 px overflow on phones).
- Overlays (cart drawer, mobile menu, order modal) use `components/useDialog.ts`: Esc, focus trap, focus restore,
  scroll lock via `lockScroll()` from `SmoothScroll.tsx` (Lenis). `MotionConfig reducedMotion="user"`.

## Known issues (top)
See §9 of the cahier des charges. Left after Lot 2:
1. E-mail delivery needs `.env.local` (see `.env.example`: RESEND_API_KEY, ORDER_EMAIL_TO, ORDER_EMAIL_FROM);
   customer acknowledgements need a verified sender domain in Resend.
2. Placeholder content to replace: contact email/WhatsApp (`lib/site.ts`), social links, some prices/specs/reviews, testimonials.
3. Rate limiting is in-memory (per server instance).

## Roadmap
Lot 0 cleanup ✅ → Lot 1 data & navigation ✅ → Lot 2 cart & orders ✅ → Lot 3 polish ✅ → Lot 2 cart & real order delivery →
Lot 3 polish (FR, responsive, a11y, SEO) → Lot 4 Vercel deploy + portfolio README.
