/**
 * Tigmi Type Definitions
 * Defines core types for products, cart items, and order forms
 */

export type ProductCategory = 'mirrors' | 'rugs' | 'pottery' | 'lanterns' | 'baskets'

export type Product = {
  id: string
  name: string
  priceMAD: number
  priceEUR: number
  category: ProductCategory
  description: string
  imageUrl: string
  artisan: string
  region: string
}

export type CartItem = {
  product: Product
  quantity: number
  note?: string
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

  addItem: (product: Product, note?: string) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  openDrawer: () => void
  closeDrawer: () => void
  hydrateFavorites: () => void
  toggleFavorite: (productId: string) => void
  removeFavorite: (productId: string) => void
  isFavorite: (productId: string) => boolean

  totalItems: number
  totalMAD: number
  totalEUR: number
}

export type { CartStore }
