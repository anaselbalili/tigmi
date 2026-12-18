/**
 * Tigmi Type Definitions
 * Defines core types for products, cart items, and order forms
 */

export type ProductCategory = 'mobilier' | 'decoration' | 'luminaire' | 'maroquinerie'

export type Product = {
  /** Also the URL slug: /produits/{id} */
  id: string
  name: string
  priceMAD: number
  priceEUR: number
  category: ProductCategory
  /** One-line pitch shown on cards. */
  description: string
  /** First image is the main one (cards, cart). */
  images: string[]
  artisan: string
  region: string
  details: string[]
  technicalSheet: { label: string; value: string }[]
  colorOptions: { name: string; hex: string }[]
  reviews: { author: string; text: string; rating: number }[]
}

export type CartItem = {
  /** product id + colour: the same product in two colours makes two lines */
  lineId: string
  product: Product
  quantity: number
  color?: string
}

export type OrderFormData = {
  fullName: string
  email: string
  whatsapp: string
  city: string
  country: string
  specialRequests: string
}

type CartStore = {
  items: CartItem[]
  favorites: string[]
  isDrawerOpen: boolean

  addItem: (product: Product, quantity?: number, color?: string) => void
  removeItem: (lineId: string) => void
  updateQuantity: (lineId: string, quantity: number) => void
  clearCart: () => void
  openDrawer: () => void
  closeDrawer: () => void
  /** Load cart and favourites from localStorage (client only, after first render). */
  hydrate: () => void
  toggleFavorite: (productId: string) => void
  removeFavorite: (productId: string) => void
  isFavorite: (productId: string) => boolean

  totalItems: number
  totalMAD: number
  totalEUR: number
}

export type { CartStore }
