import type { Product } from '@/types'

export type HeritageItem = Product & {
  buttonLabel: string
  details: string[]
  technicalSheet: { label: string; value: string }[]
  colorOptions: { name: string; hex: string }[]
  reviews: { author: string; text: string; rating: number }[]
}

export const HERITAGE_ITEMS: HeritageItem[] = [
  {
    id: 'heritage-1',
    name: "L'Assise Majestueuse",
    buttonLabel: 'Explorer la piece',
    priceMAD: 1650,
    priceEUR: 165,
    category: 'rugs',
    description: 'Tabouret en cuir veritable et bois de cedre noble.',
    imageUrl: '/product1.webp',
    artisan: 'Atelier Tigmi',
    region: 'Marrakech',
    details: ['Bois de cedre massif', 'Cuir grave a la main', 'Finition artisanale premium'],
    technicalSheet: [
      { label: 'Materiaux', value: 'Cedre massif et cuir naturel' },
      { label: 'Dimensions', value: 'H 52cm x L 43cm x P 43cm' },
      { label: 'Finition', value: 'Gravure artisanale et patine manuelle' },
    ],
    colorOptions: [
      { name: 'Camel', hex: '#9B633E' },
      { name: 'Marron', hex: '#5F3A23' },
      { name: 'Ebene', hex: '#2D211D' },
    ],
    reviews: [
      { author: 'Salma B.', text: 'Qualite magnifique, encore plus beau en vrai.', rating: 5 },
      { author: 'Yassine A.', text: 'Livraison rapide, piece elegante et solide.', rating: 5 },
    ],
  },
  {
    id: 'heritage-2',
    name: 'Lanterne Eclat Aura',
    buttonLabel: 'Explorer la piece',
    priceMAD: 980,
    priceEUR: 98,
    category: 'lanterns',
    description: 'Cuivre cisele pour une ambiance tamisee et chaleureuse.',
    imageUrl: '/product2.webp',
    artisan: 'Atelier Tigmi',
    region: 'Fes',
    details: ['Cuivre cisele', 'Lumiere chaleureuse', 'Fabrication artisanale de Fes'],
    technicalSheet: [
      { label: 'Materiaux', value: 'Cuivre cisele et verre artisanal' },
      { label: 'Dimensions', value: 'H 48cm x L 22cm' },
      { label: 'Usage', value: 'Interieur - ambiance tamisee' },
    ],
    colorOptions: [
      { name: 'Cuivre', hex: '#8B4A2A' },
      { name: 'Bronze', hex: '#6A4A3C' },
      { name: 'Noir', hex: '#2B2A2A' },
    ],
    reviews: [
      { author: 'Nadia H.', text: 'La lumiere est douce et superbe la nuit.', rating: 5 },
      { author: 'Imane T.', text: 'Tres belle finition, style authentique.', rating: 4 },
    ],
  },
  {
    id: 'heritage-3',
    name: 'Besace Heritage',
    buttonLabel: 'Explorer la piece',
    priceMAD: 890,
    priceEUR: 89,
    category: 'baskets',
    description: 'Maroquinerie en cuir veritable bordeaux aux finitions fines.',
    imageUrl: '/product3.webp',
    artisan: 'Atelier Tigmi',
    region: 'Marrakech',
    details: ['Cuir veritable', 'Surpiqures soignees', 'Format pratique et elegant'],
    technicalSheet: [
      { label: 'Materiaux', value: 'Cuir pleine fleur' },
      { label: 'Dimensions', value: 'H 24cm x L 31cm x P 8cm' },
      { label: 'Detail', value: 'Fermeture magnetique et sangle reglable' },
    ],
    colorOptions: [
      { name: 'Bordeaux', hex: '#6F1D2E' },
      { name: 'Cognac', hex: '#8A4D2B' },
      { name: 'Noir', hex: '#1D1B1A' },
    ],
    reviews: [
      { author: 'Hajar M.', text: 'Tres belle besace, cuir de grande qualite.', rating: 5 },
      { author: 'Karim E.', text: 'Design chic, parfait pour un cadeau.', rating: 5 },
    ],
  },
  {
    id: 'heritage-4',
    name: 'Gueridon Azur',
    buttonLabel: 'Explorer la piece',
    priceMAD: 1290,
    priceEUR: 129,
    category: 'mirrors',
    description: "Table d'appoint en zellige traditionnel bleu.",
    imageUrl: '/product4.webp',
    artisan: 'Atelier Tigmi',
    region: 'Fes',
    details: ['Plateau en zellige', 'Structure artisanale robuste', 'Piece signature TIGMI'],
    technicalSheet: [
      { label: 'Materiaux', value: 'Laiton et zellige traditionnel' },
      { label: 'Dimensions', value: 'H 58cm x L 48cm' },
      { label: 'Style', value: 'Piece decorative contemporaine' },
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
]
