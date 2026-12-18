/**
 * TIGMI catalogue: the single source of truth for products.
 * Every page (home, shop, product page, cart, favourites, order API) reads from here.
 *
 * Prices (MAD) are set against what comparable handmade pieces sell for in Moroccan shops
 * (survey of December 2026: Artiland, Cascadia, artisanat-et-decoration, Jumia, Hachkar),
 * positioned at the artisan / boutique level. The 1 300 Dh "Édition Atlas" comes from the design.
 * Euro prices are derived from MAD_PER_EUR. Reviews are still placeholders.
 */
import type { Product, ProductCategory } from '@/types'

export const CATEGORIES: { id: ProductCategory; label: string; image: string }[] = [
  { id: 'mobilier', label: 'Mobilier', image: '/mobiler.webp' },
  { id: 'decoration', label: 'Décoration', image: '/decoration.webp' },
  { id: 'luminaire', label: 'Luminaire', image: '/luminaire.webp' },
  { id: 'maroquinerie', label: 'Maroquinerie', image: '/maroquinerie.webp' },
]

/** Bank Al-Maghrib reference rate, December 2026 (≈ 11 DH for 1 €). */
export const MAD_PER_EUR = 11

const CATALOGUE: Omit<Product, 'priceEUR'>[] = [
  {
    id: 'assise-majestueuse',
    name: "L'Assise Majestueuse",
    priceMAD: 1450,
    category: 'mobilier',
    description: 'Tabouret en cuir véritable et bois de cèdre noble.',
    images: ['/product4.webp', '/assise-majestueuse-2.webp'],
    artisan: 'Atelier Tigmi',
    region: 'Marrakech',
    details: ['Bois de cèdre massif', 'Cuir gravé à la main', 'Finition artisanale premium'],
    technicalSheet: [
      { label: 'Matériaux', value: 'Cèdre massif et cuir naturel' },
      { label: 'Dimensions', value: 'H 52 cm × L 43 cm × P 43 cm' },
      { label: 'Finition', value: 'Gravure artisanale et patine manuelle' },
    ],
    colorOptions: [
      { name: 'Camel', hex: '#9B633E' },
      { name: 'Marron', hex: '#5F3A23' },
      { name: 'Ébène', hex: '#2D211D' },
    ],
    reviews: [
      { author: 'Salma B.', text: 'Qualité magnifique, encore plus beau en vrai.', rating: 5 },
      { author: 'Yassine A.', text: 'Livraison rapide, pièce élégante et solide.', rating: 5 },
    ],
  },
  {
    id: 'assise-imperiale-atlas',
    name: "L'Assise Impériale — Édition Atlas",
    priceMAD: 1300,
    category: 'mobilier',
    description: 'Pouf en cuir bicolore cousu main sur piètement en bois tourné.',
    images: ['/assise-imperiale.webp', '/mobiler.webp'],
    artisan: 'Atelier Tigmi',
    region: 'Fès',
    details: ['Cuir d’agneau bicolore', 'Broderie traditionnelle', 'Piètement en bois tourné'],
    technicalSheet: [
      { label: 'Matériaux', value: 'Cuir d’agneau et bois de noyer' },
      { label: 'Dimensions', value: 'H 48 cm × Ø 40 cm' },
      { label: 'Finition', value: 'Coutures et broderies main' },
    ],
    colorOptions: [
      { name: 'Rouge Atlas', hex: '#A3242B' },
      { name: 'Sable', hex: '#C9A27A' },
    ],
    reviews: [
      { author: 'Brooklyn S.', text: 'Le cuir embossé est d’une finesse rare.', rating: 5 },
      { author: 'Mehdi K.', text: 'Superbe pièce, les couleurs sont éclatantes.', rating: 4 },
    ],
  },
  {
    id: 'assise-signature',
    name: 'Assise Signature',
    priceMAD: 1350,
    category: 'mobilier',
    description: 'Pouf en cuir gravé main sur base en bois sculpté.',
    images: ['/assise-signature.webp'],
    artisan: 'Atelier Tigmi',
    region: 'Marrakech',
    details: ['Cuir gravé et étoile brodée', 'Base en bois sculpté teinté', 'Assise rembourrée'],
    technicalSheet: [
      { label: 'Matériaux', value: 'Cuir de chèvre et bois de thuya' },
      { label: 'Dimensions', value: 'H 46 cm × Ø 42 cm' },
      { label: 'Finition', value: 'Gravure et sculpture à la main' },
    ],
    colorOptions: [
      { name: 'Naturel', hex: '#C08A55' },
      { name: 'Cognac', hex: '#8A4D2B' },
    ],
    reviews: [{ author: 'Lina R.', text: 'Confortable et très décoratif.', rating: 5 }],
  },
  {
    id: 'tabouret-nomade',
    name: 'Tabouret Nomade',
    priceMAD: 690,
    category: 'mobilier',
    description: 'Tabouret pliant en cuir tendu et bois de cèdre, inspiré des campements.',
    images: ['/tabouret-nomade.webp'],
    artisan: 'Atelier Tigmi',
    region: 'Zagora',
    details: ['Pliable et léger', 'Cuir épais tendu', 'Pieds en cèdre brut'],
    technicalSheet: [
      { label: 'Matériaux', value: 'Cuir de vachette et cèdre' },
      { label: 'Dimensions', value: 'H 45 cm × L 40 cm (ouvert)' },
      { label: 'Usage', value: 'Intérieur et terrasse couverte' },
    ],
    colorOptions: [{ name: 'Terracotta', hex: '#B5603C' }],
    reviews: [{ author: 'Omar T.', text: 'Pratique et beau, parfait pour le balcon.', rating: 4 }],
  },
  {
    id: 'gueridon-azur',
    name: 'Guéridon Azur',
    priceMAD: 1890,
    category: 'decoration',
    description: "Table d'appoint en zellige traditionnel et laiton brossé.",
    images: ['/product1.webp'],
    artisan: 'Atelier Tigmi',
    region: 'Fès',
    details: ['Plateau en zellige', 'Structure artisanale robuste', 'Pièce signature TIGMI'],
    technicalSheet: [
      { label: 'Matériaux', value: 'Laiton et zellige traditionnel' },
      { label: 'Dimensions', value: 'H 58 cm × L 48 cm' },
      { label: 'Style', value: 'Pièce décorative contemporaine' },
    ],
    colorOptions: [
      { name: 'Bleu', hex: '#2D4D74' },
      { name: 'Ivoire', hex: '#E4D8C8' },
      { name: 'Or', hex: '#B3872D' },
    ],
    reviews: [
      { author: 'Sara L.', text: 'Le zellige est magnifique, rendu haut de gamme.', rating: 5 },
      { author: 'Omar R.', text: 'Exactement comme sur les photos.', rating: 4 },
    ],
  },
  {
    id: 'lanterne-eclat-aura',
    name: 'Lanterne Éclat Aura',
    priceMAD: 1150,
    category: 'luminaire',
    description: 'Cuivre ciselé pour une ambiance tamisée et chaleureuse.',
    images: ['/product3.webp'],
    artisan: 'Atelier Tigmi',
    region: 'Fès',
    details: ['Cuivre ciselé', 'Lumière chaleureuse', 'Fabrication artisanale de Fès'],
    technicalSheet: [
      { label: 'Matériaux', value: 'Cuivre ciselé et verre artisanal' },
      { label: 'Dimensions', value: 'H 48 cm × L 22 cm' },
      { label: 'Usage', value: 'Intérieur — ambiance tamisée' },
    ],
    colorOptions: [
      { name: 'Cuivre', hex: '#8B4A2A' },
      { name: 'Bronze', hex: '#6A4A3C' },
      { name: 'Noir', hex: '#2B2A2A' },
    ],
    reviews: [
      { author: 'Nadia H.', text: 'La lumière est douce et superbe la nuit.', rating: 5 },
      { author: 'Imane T.', text: 'Très belle finition, style authentique.', rating: 4 },
    ],
  },
  {
    id: 'besace-heritage',
    name: 'Besace Héritage',
    priceMAD: 690,
    category: 'maroquinerie',
    description: 'Maroquinerie en cuir véritable bordeaux aux finitions fines.',
    images: ['/product2.webp'],
    artisan: 'Atelier Tigmi',
    region: 'Marrakech',
    details: ['Cuir véritable', 'Surpiqûres soignées', 'Format pratique et élégant'],
    technicalSheet: [
      { label: 'Matériaux', value: 'Cuir pleine fleur' },
      { label: 'Dimensions', value: 'H 24 cm × L 31 cm × P 8 cm' },
      { label: 'Détail', value: 'Fermeture magnétique et sangle réglable' },
    ],
    colorOptions: [
      { name: 'Bordeaux', hex: '#6F1D2E' },
      { name: 'Cognac', hex: '#8A4D2B' },
      { name: 'Noir', hex: '#1D1B1A' },
    ],
    reviews: [
      { author: 'Hajar M.', text: 'Très belle besace, cuir de grande qualité.', rating: 5 },
      { author: 'Karim E.', text: 'Design chic, parfait pour un cadeau.', rating: 5 },
    ],
  },
]

export const PRODUCTS: Product[] = CATALOGUE.map((product) => ({
  ...product,
  priceEUR: Math.round(product.priceMAD / MAD_PER_EUR),
}))

/** The four pieces featured on the home page ("Collection Exclusive Heritage"). */
export const HERITAGE_IDS = ['assise-majestueuse', 'lanterne-eclat-aura', 'besace-heritage', 'gueridon-azur']

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function getProductsByCategory(category?: ProductCategory): Product[] {
  return category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS
}

export function isCategory(value: unknown): value is ProductCategory {
  return CATEGORIES.some((c) => c.id === value)
}

/** Same category first, then the rest; never the product itself. */
export function getSimilarProducts(product: Product, limit = 4): Product[] {
  const others = PRODUCTS.filter((p) => p.id !== product.id)
  return [...others.filter((p) => p.category === product.category), ...others.filter((p) => p.category !== product.category)].slice(0, limit)
}

export function formatMAD(value: number): string {
  // fr-FR groups thousands with a narrow space that nearly vanishes in small bold text: use a regular
  // non-breaking space instead, and keep "Dh" on the same line.
  return `${value.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, '\u00a0')}\u00a0Dh`
}
