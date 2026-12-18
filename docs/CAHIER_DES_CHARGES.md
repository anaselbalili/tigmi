# Cahier des charges — TIGMI

> Boutique en ligne d'artisanat marocain (mobilier, luminaires, décoration, maroquinerie).
> Version 1.0 — 03/12/2026 — Projet portfolio (Next.js)

---

## 1. Contexte et objectifs

**TIGMI** (« la maison » en amazigh) est une vitrine e-commerce qui met en avant des pièces
artisanales marocaines façonnées par des maîtres artisans (cuivre, zellige, cuir, cèdre).

Objectifs :

1. **Présenter** l'univers de la marque (histoire, savoir-faire, lookbook, Instagram).
2. **Vendre** : catalogue → fiche produit → panier → demande de commande.
3. **Convertir sans paiement en ligne** (V1) : la commande est une *demande* confirmée ensuite
   par l'équipe via WhatsApp / e-mail sous 24 h.
4. **Servir de projet portfolio** : code propre, build vert, rapide, responsive, déployé sur Vercel.

## 2. Cibles

| Cible | Besoin |
|---|---|
| Client marocain (MAD) | Acheter une pièce, être recontacté sur WhatsApp |
| Client international (EUR) | Découvrir l'artisanat, commander avec livraison à l'étranger |
| Gérant TIGMI | Recevoir les commandes de façon fiable (e-mail / WhatsApp) |
| Recruteur (portfolio) | Voir un site fini, rapide, sans bug, au code lisible |

## 3. Périmètre fonctionnel

### 3.1 Pages

| Route | Page | État actuel |
|---|---|---|
| `/` | Accueil (Hero, À propos, Harmonie, Artisan + vidéo, Univers, Collection Héritage, Expérience, Instagram, Footer) | ✅ existe |
| `/product-pages` → **`/boutique`** | Catalogue par collection | ⚠️ existe, à renommer |
| `/produits/[id]` | Fiche produit | ⚠️ existe, à compléter |
| **`/panier`** | Page panier | ❌ `cart-page.tsx` n'est pas une route |
| **`/favoris`** | Produits favoris | ❌ section désactivée |
| **`/contact`** | Formulaire de contact | ❌ lien mort |
| `/not-found` | 404 en français | ❌ page par défaut |

### 3.2 Fonctionnalités

**F1 — Catalogue**
- Source unique de données produits (fusionner `data.ts` et `heritageProducts.ts`).
- Filtrage par catégorie : Mobilier, Décoration, Luminaire, Maroquinerie.
- Les cartes « Univers TIGMI » de l'accueil mènent au catalogue filtré.
- Prix affichés en MAD (et EUR en option), identiques partout.

**F2 — Fiche produit**
- Galerie d'images, description, fiche technique, avis, artisan, région.
- Choix couleur + quantité → **Ajouter au panier** (la variante est conservée) et **Commander maintenant**.
- Produits similaires → liens vers leurs propres fiches.
- Métadonnées SEO par produit (`generateMetadata`) et pages pré-générées (`generateStaticParams`).

**F3 — Panier**
- Tiroir latéral + page `/panier`.
- Ajouter, modifier la quantité, supprimer, vider ; miniatures réelles des produits.
- **Persistance** dans `localStorage` (le panier survit au rechargement).
- Ligne de panier = produit + couleur (deux couleurs = deux lignes).

**F4 — Favoris**
- Cœur sur chaque carte, page `/favoris`, compteur dans la navbar, persistance locale.

**F5 — Commande (sans paiement)**
- Formulaire : nom, e-mail, WhatsApp, ville, pays, demandes spéciales.
- Validation côté client **et** côté serveur (schéma Zod).
- **Le serveur recalcule les prix** à partir des IDs produits (ne jamais faire confiance au total envoyé).
- Envoi de la commande : e-mail au gérant + accusé de réception au client (Resend ou SMTP),
  et/ou lien WhatsApp pré-rempli (`wa.me`).
- Numéro de commande affiché sur l'écran de confirmation.
- Protection anti-spam : champ « honeypot » + limite de requêtes simple.

**F6 — Newsletter & contact**
- Formulaire newsletter du footer fonctionnel (route API, message de succès/erreur).
- Page / formulaire de contact.

**F7 — Navigation**
- Liens de la navbar valides depuis **toutes** les pages (`/#our-story` et non `#our-story`).
- Bouton CTA du Hero → catalogue.
- Bouton compte : retiré en V1 (ou désactivé, avec l'indication « bientôt »).

### 3.3 Hors périmètre V1
Paiement en ligne (CMI / Stripe), comptes clients, back-office d'administration, multilingue.
→ prévus en V2 (voir §8).

## 4. Exigences non fonctionnelles

| Domaine | Exigence | Critère d'acceptation |
|---|---|---|
| Qualité | Build et lint propres | `npm run build` et `npm run lint` : 0 erreur |
| Performance | Assets optimisés | `public/` < 25 Mo ; aucune image > 500 Ko ; vidéo < 10 Mo ; Lighthouse Perf ≥ 85 (mobile) |
| Responsive | Mobile-first | Aucun débordement horizontal à 360 px ; testé à 360 / 768 / 1280 / 1920 px |
| Accessibilité | WCAG AA de base | `alt` pertinents, focus visible, modales fermables avec Échap, Lighthouse A11y ≥ 90 |
| SEO | Référencement de base | `lang="fr"`, titres/descriptions par page, Open Graph, `sitemap.xml`, `robots.txt` |
| Langue | Cohérence | Toute l'interface en **français** (aujourd'hui le panier et la commande sont en anglais) |
| Sécurité | Entrées validées | Validation Zod serveur, prix recalculés, pas de secrets dans le code (`.env.local`) |
| Hygiène du dépôt | Repo propre | `.history/` retiré de Git et ignoré, README du projet |

## 5. Charte graphique (existante)

- **Couleurs** : brun `#944C22`, brun foncé `#582913`, bordeaux `#9D1A2A`, sable `#FAF8F5`,
  bordure `#E6B79C`, footer `#231812`, accent `#D9773E`.
- **Polices** : Playfair Display (titres Hero), Cormorant Garamond (titres), Prata (navigation), Inter (texte).
- **Motifs** : cartes en arche (`rounded-t-[220px]`), fond à motif `pattern.png`, animations douces (framer-motion).

## 6. Architecture technique

| Élément | Choix |
|---|---|
| Framework | Next.js 16.5 (App Router, Turbopack), React 19.2, TypeScript 5 |
| Style | Tailwind CSS v4 (tokens `tigmi-*`) |
| État | Zustand (+ middleware `persist` pour panier et favoris) |
| Animations | framer-motion |
| Icônes | lucide-react |
| Validation | Zod (schémas partagés client / serveur) |
| E-mail | Resend (clé dans `.env.local`) |
| Hébergement | Vercel |

Modèle de données cible :

```ts
type Category = 'mobilier' | 'decoration' | 'luminaire' | 'maroquinerie'

type Product = {
  id: string; slug: string; name: string; description: string
  category: Category; priceMAD: number; priceEUR: number
  images: string[]; artisan: string; region: string
  details: string[]; technicalSheet: { label: string; value: string }[]
  colorOptions: { name: string; hex: string }[]
  reviews: { author: string; text: string; rating: number }[]
}

type CartLine = { productId: string; color?: string; quantity: number }
```

## 7. Plan de livraison

| Lot | Contenu | Résultat |
|---|---|---|
| **0 — Assainissement** ✅ (03/12/2026) | Retirer `.history/` de Git, corriger les 5 erreurs de lint, réinstaller les dépendances, compresser les images/vidéo | Repo propre, build + lint verts, site léger |
| **1 — Données & navigation** ✅ (18/12/2026) | Source produits unique, catégories cohérentes, prix alignés, liens réparés, `/boutique`, `/panier`, `/favoris`, 404 | Tous les liens fonctionnent |
| **2 — Panier & commande** ✅ (18/12/2026) | Persistance, variantes, miniatures, API commande validée + e-mail + WhatsApp, n° de commande | Une commande arrive réellement au gérant |
| **3 — Finitions** ✅ (18/12/2026) | Interface 100 % FR, responsive 360 px, accessibilité, SEO, newsletter, contact | Lighthouse ≥ 85/90 |
| **4 — Mise en ligne** | README portfolio, captures, déploiement Vercel, domaine | URL publique dans le portfolio |

## 8. Évolutions V2
Paiement en ligne (CMI pour le Maroc, Stripe à l'international), back-office (CMS headless
ou Prisma + PostgreSQL), comptes clients, suivi de commande, version anglaise / arabe.

## 9. Anomalies relevées lors de l'audit (03/12/2026)

| # | Gravité | Anomalie | Emplacement |
|---|---|---|---|
| 1 | 🔴 ✅ | La commande n'est envoyée nulle part (simple `console.log`) alors que l'écran affirme « Order details have been sent to {email} » | `src/app/api/order/route.ts`, `OrderModal.tsx` |
| 2 | 🔴 ✅ | `public/` pèse **278 Mo** : SVG de 10 à 41 Mo (images bitmap intégrées), vidéo de 88 Mo, `pattern.png` de 14 Mo | `public/` |
| 3 | 🔴 ✅ | Lint en échec : 5 erreurs (setState dans un effet ×2, caractères non échappés ×3) | `OrderModal.tsx`, `FavoritesSection.tsx`, `Testimonials.tsx` |
| 4 | 🟠 ✅ | Le CTA du Hero pointe vers `#featured-products`, section désactivée | `HeroSection.tsx` |
| 5 | 🟠 ✅ | Liens navbar « Favoris » (`#favorites`) et « Contact » (`#contact`) morts : sections commentées | `Navbar.tsx`, `page.tsx` |
| 6 | 🟠 ✅ | Ancres de la navbar relatives (`#our-story`) : ne fonctionnent pas hors de l'accueil | `Navbar.tsx` |
| 7 | 🟠 ✅ | `cart-page.tsx` n'est pas une route Next.js : la page panier est inaccessible | `src/app/cart-page.tsx` |
| 8 | 🟠 ✅ | Prix incohérents : Assise 1 800 Dh dans le catalogue contre 1 650 Dh dans les données | `product-pages/page.tsx` |
| 9 | 🟠 ✅ | Panier non persistant : il est vidé à chaque rechargement | `cartStore.ts` |
| 10 | 🟠 ✅ | Fiche produit : couleur et quantité non ajoutées au panier ; pas de bouton « Ajouter au panier » | `produits/[id]/page.tsx` |
| 11 | 🟠 ✅ | Le serveur fait confiance aux totaux envoyés par le client | `api/order/route.ts` |
| 12 | 🟡 ✅ | Catégories incohérentes (Besace = `baskets`, Guéridon = `mirrors`) ; `data.ts` référence 6 images inexistantes (`/images/product-*.jpg`) | `lib/` |
| 13 | 🟡 ✅ | Produits similaires : « Explorer la pièce » mène au catalogue, pas à la fiche | `produits/[id]/page.tsx` |
| 14 | 🟡 ✅ | L'ajout au panier depuis le catalogue ne donne aucun retour (le tiroir ne s'ouvre pas) | `product-pages/page.tsx` |
| 15 | 🟡 ✅ | Newsletter du footer : `action="#"` (bouton compte retiré au Lot 1) | `Footer.tsx`, `Navbar.tsx` |
| 16 | 🟡 ✅ | Interface mixte FR/EN ; `lang="en"` et `locale: en_US` (Lot 1 : `lang`, métadonnées, panier → FR ; Lot 2 : fenêtre de commande → FR) | `layout.tsx`, panier, commande |
| 17 | 🟡 ✅ | Largeurs fixes (cartes Univers 368×704 px, encart avis 290 px) : débordement sur mobile | `CategoriesSection.tsx`, `HeroSection.tsx` |
| 18 | 🟡 ✅ | Miniature du panier = nom de catégorie au lieu de l'image | `CartItem.tsx` |
| 19 | 🟡 ✅ | `.history/` (533 fichiers de l'historique local de VS Code) est versionné dans Git | racine |
| 20 | ⚪ ✅ | `node_modules` installé sur un autre OS (binaire SWC macOS manquant) → `npm ci` requis | racine |
| 21 | ⚪ ✅ | README par défaut de create-next-app | `README.md` |
| 22 | 🟠 ✅ | « L'Assise Majestueuse » (tabouret) s'affiche avec la photo d'une table en zellige (`product1`) | `heritageProducts.ts` |

**Constat global** : le build de production **passe** (TypeScript OK, 5 routes générées).
La vitrine est visuellement aboutie ; ce qui manque, c'est le tunnel de commande réel,
la cohérence des données et des liens, et le poids des médias.

## 10. Résultats après les lots 2 et 3 (18/12/2026)

- Lighthouse (build de production, mobile et ordinateur) : **100 / 100 / 100 / 100** (performance,
  accessibilité, bonnes pratiques, SEO) sur l'accueil, la boutique, les fiches produit et le contact.
  `/panier` et `/favoris` : SEO 66 volontairement (pages exclues de l'indexation).
- Aucun débordement horizontal de 320 à 1440 px (7 pages × 5 largeurs, Chromium).
- Sécurité : Next.js 16.5.3 (`npm audit` : 0 vulnérabilité), en-têtes CSP / HSTS / X-Frame-Options /
  Referrer-Policy / Permissions-Policy, API avec contrôle d'origine, taille et type de requête,
  validation Zod, prix recalculés côté serveur, honeypot et limite de requêtes.

## 11. Compléments (18/12/2026)

- **Prix** alignés sur le marché marocain (relevé de décembre 2026 : Artiland, Cascadia,
  artisanat-et-decoration, Jumia, Hachkar), au niveau « pièce d'artisan / boutique » :

  | Pièce | Prix | Repères relevés |
  |---|---|---|
  | L'Assise Majestueuse | 1 450 Dh | tabouret bois et cuir 950 Dh ; poufs brodés haut de gamme 1 500 – 2 500 Dh |
  | L'Assise Impériale — Édition Atlas | 1 300 Dh | prix de la maquette, dans la fourchette du marché |
  | Assise Signature | 1 350 Dh | même fourchette |
  | Tabouret Nomade (pliant) | 690 Dh | 200 – 450 Dh (simples) à 950 Dh (artisanal) |
  | Guéridon Azur (zellige) | 1 890 Dh | tables d'appoint en zellige neuves 1 500 – 2 500 Dh |
  | Lanterne Éclat Aura (48 cm) | 1 150 Dh | lanterne en cuivre ciselé de 50 cm : 1 200 Dh |
  | Besace Héritage | 690 Dh | 180 – 600 Dh (Jumia) ; 80 – 180 € en boutique artisanale |

  Les prix en euros sont calculés (`MAD_PER_EUR = 11`, cours de référence de décembre 2026).
- **Contact** : formulaire (`/api/contact`, mêmes protections que la commande).
- **Boutique** : tri par prix, grille animée au filtrage et au tri.
- **Fiche produit** : galerie à balayer (flèches, clavier, glisser), prix indicatif en euros.
- **Animations** : révélation « rideau » des grandes images, parallaxe de la bannière artisan,
  apparition en cascade du mur Instagram, compteur du panier animé, micro-interactions.
- **README** de portfolio.

## 12. Réservations (19/12/2026)

- Le site prend des **réservations** gratuites tant que les pièces ne sont pas disponibles
  (`RESERVATION_MODE` dans `src/lib/orderMode.ts` ; `false` = retour aux commandes).
- Réservations enregistrées dans PostgreSQL ; statut par pièce : en attente, prévenu, confirmé, annulé.
- Page privée `/admin` : demande par pièce et par couleur, messages WhatsApp et e-mail déjà rédigés,
  suppression d'une réservation et des coordonnées associées.
- Reste à faire : base de données en ligne, alerte e-mail au gérant (Resend), suivi côté client.
