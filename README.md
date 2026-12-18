# TIGMI — Moroccan craftsmanship, contemporary design

E-commerce showcase for **TIGMI**, a workshop in Rabat that makes furniture, lighting, decor and leather goods
by hand. Visitors browse the collections, save favourites, fill a cart and send an order request (no online
payment: the workshop gets back to the customer to confirm).

The interface is in French; prices are in Moroccan dirhams (with an approximate euro price on product pages).

## Features

- **Shop** (`/boutique`): four collections, filter by collection, sort by price, animated grid.
- **Product pages** (`/produits/[id]`): swipeable photo gallery, colour and quantity, technical sheet, reviews,
  similar pieces, statically generated with per-product SEO metadata and structured data.
- **Cart** (drawer + `/panier`) and **favourites** (`/favoris`): saved in the browser, synced across tabs,
  one line per product and colour.
- **Reservation mode** (`RESERVATION_MODE` in `src/lib/orderMode.ts`): customers reserve a piece for free and are told
  when it is ready. Set it to `false` to go back to regular orders.
- **Private page** (`/admin`): demand per piece and colour, follow-up status, pre-written WhatsApp / e-mail messages.
- **Order request**: validated form, order number (`TG-YYMMDD-XXXX`), e-mail to the shop and acknowledgement
  to the customer through [Resend](https://resend.com), optional pre-filled WhatsApp message.
- **Contact form** and **newsletter** sign-up, delivered by e-mail as well.
- Smooth scrolling (Lenis) and scroll-driven animations (framer-motion), all disabled when the visitor asks
  for reduced motion.

## Quality

- Lighthouse (production build): **100 / 100 / 100 / 100** for performance, accessibility, best practices
  and SEO on the main pages, on mobile and desktop.
- Responsive from 320 px to wide desktop; keyboard friendly (focus trap and Esc in dialogs, skip link,
  visible focus ring); WCAG AA contrast.
- Security: the server re-prices every order from the catalogue (client totals are never trusted); requests
  are checked for origin, content type and size; Zod validation shared by client and server; honeypot and
  rate limiting on every form; Content-Security-Policy, HSTS and related headers; no secrets in the code.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · framer-motion · Lenis · Zustand · Zod · PostgreSQL ·
lucide-react

## Getting started

```bash
npm ci
cp .env.example .env.local   # optional: fill in the Resend settings to receive e-mails
npm run dev                  # http://localhost:3000
```

Without database or e-mail settings, in development, orders, contact messages and newsletter sign-ups are written to
`.orders/` (git-ignored) so every flow can be tried end to end. In production, reservations need a
database (or Resend); contact and newsletter need Resend.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL database for reservations (tables are created automatically) |
| `ADMIN_PASSWORD` | Password of `/admin`, 12 characters minimum |
| `RESEND_API_KEY` | Resend API key |
| `ORDER_EMAIL_TO` | Inbox that receives orders and messages |
| `ORDER_EMAIL_FROM` | Sender, e.g. `TIGMI <commandes@your-domain>` (domain verified in Resend) |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for canonical links, Open Graph and the sitemap |

Other commands: `npm run build`, `npm start`, `npm run lint`.

## Project layout

```
src/app/            pages (home sections, boutique, produits/[id], panier, favoris, contact), API routes
src/components/     navbar, footer, cart drawer, order modal, contact form, animation helpers
src/lib/            catalogue (products.ts), cart store, order and contact schemas, e-mail delivery,
                    request guards (http.ts), rate limiting, brand settings (site.ts)
docs/               specification (CAHIER_DES_CHARGES.md) and technical context (CONTEXT.md)
```

Brand contact details (e-mail, WhatsApp) live in `src/lib/site.ts`; anything left `null` is hidden.
