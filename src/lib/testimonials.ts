/**
 * Customer testimonials shown in "L'Expérience TIGMI".
 * Placeholder content from the design mock-up: replace with real customer
 * reviews (with their consent) before the site goes live.
 */
export type Testimonial = {
  name: string
  city: string
  text: string
  rating: number
  avatar: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Brooklyn Simmons',
    city: 'Paris, France',
    text: "La qualité de l'Assise Impériale est époustouflante. Le cuir embossé est d'une finesse rare et le bois naturel apporte une solidité que l'on ne trouve plus ailleurs.",
    rating: 4.5,
    avatar: '/experience/avis-1.webp',
  },
  {
    name: 'Lucas Moreau',
    city: 'Lyon, France',
    text: "Ma besace en cuir vieillit à merveille. On sent le travail de l'artisan dans chaque couture, c'est une pièce que je garderai des années.",
    rating: 4.5,
    avatar: '/experience/avis-4.webp',
  },
  {
    name: 'Salma Idrissi',
    city: 'Rabat, Maroc',
    text: "Livraison soignée et emballage impeccable. Le guéridon en zellige est encore plus beau qu'en photo, il illumine tout mon salon.",
    rating: 5,
    avatar: '/experience/avis-3.webp',
  },
  {
    name: 'Youssef Alaoui',
    city: 'Marrakech, Maroc',
    text: "Une équipe attentive sur WhatsApp et des conseils précieux pour choisir mes pièces. Je recommande TIGMI les yeux fermés.",
    rating: 4,
    avatar: '/experience/avis-5.webp',
  },
  {
    name: 'Amina Benali',
    city: 'Casablanca, Maroc',
    text: "La lanterne Éclat Aura transforme complètement notre intérieur le soir. Les motifs ciselés projettent une lumière magnifique.",
    rating: 5,
    avatar: '/experience/avis-2.webp',
  },
]
