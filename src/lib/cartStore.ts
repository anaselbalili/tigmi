/**
 * Tigmi cart + favourites store (Zustand).
 *
 * Both are saved in localStorage. The cart is saved as { productId, color, quantity } only and
 * rebuilt from the product catalogue when loaded, so a saved cart never carries a stale price.
 * `hydrate()` runs once after the first render (LayoutClient) to avoid hydration mismatches.
 */

'use client'

import { create } from 'zustand'
import type { CartItem, CartStore } from '@/types'
import { getProduct } from '@/lib/products'

export const MAX_QUANTITY = 20

const CART_KEY = 'tigmi-cart'
const FAVORITES_KEY = 'tigmi-favorites'

export const cartLineId = (productId: string, color?: string) => `${productId}::${color ?? ''}`

type SavedLine = { productId: string; color?: string; quantity: number }

const calculateTotals = (items: CartItem[]) => ({
  totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
  totalMAD: items.reduce((sum, item) => sum + item.product.priceMAD * item.quantity, 0),
  totalEUR: items.reduce((sum, item) => sum + item.product.priceEUR * item.quantity, 0),
})

const clampQuantity = (quantity: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)))

function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const saved = window.localStorage.getItem(key)
    return saved ? (JSON.parse(saved) as T) : fallback
  } catch {
    return fallback
  }
}

function writeJSON(key: string, value: unknown) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Private mode / quota: the cart still works for this visit.
  }
}

/** Rebuild cart lines from storage, dropping unknown products or colours and fixing quantities. */
function loadCart(): CartItem[] {
  const saved = readJSON<SavedLine[]>(CART_KEY, [])
  if (!Array.isArray(saved)) return []
  const items: CartItem[] = []
  for (const line of saved) {
    const product = line && typeof line.productId === 'string' ? getProduct(line.productId) : undefined
    if (!product || typeof line.quantity !== 'number') continue
    const color = product.colorOptions.some((c) => c.name === line.color) ? line.color : undefined
    const lineId = cartLineId(product.id, color)
    const existing = items.find((item) => item.lineId === lineId)
    if (existing) existing.quantity = clampQuantity(existing.quantity + line.quantity)
    else items.push({ lineId, product, color, quantity: clampQuantity(line.quantity) })
  }
  return items
}

const saveCart = (items: CartItem[]) =>
  writeJSON(
    CART_KEY,
    items.map(({ product, color, quantity }) => ({ productId: product.id, color, quantity }) satisfies SavedLine)
  )

export const useCartStore = create<CartStore>((set, get) => {
  /** Apply a new list of lines: recompute totals and save. */
  const commit = (items: CartItem[]) => {
    saveCart(items)
    return { items, ...calculateTotals(items) }
  }

  const saveFavorites = (favorites: string[]) => {
    writeJSON(FAVORITES_KEY, favorites)
    return { favorites }
  }

  return {
    items: [],
    favorites: [],
    isDrawerOpen: false,
    totalItems: 0,
    totalMAD: 0,
    totalEUR: 0,

    addItem: (product, quantity = 1, color) => {
      const lineId = cartLineId(product.id, color)
      set((state) => {
        const exists = state.items.some((item) => item.lineId === lineId)
        return commit(
          exists
            ? state.items.map((item) =>
                item.lineId === lineId ? { ...item, quantity: clampQuantity(item.quantity + quantity) } : item
              )
            : [...state.items, { lineId, product, quantity: clampQuantity(quantity), color }]
        )
      })
    },

    removeItem: (lineId) => set((state) => commit(state.items.filter((item) => item.lineId !== lineId))),

    updateQuantity: (lineId, quantity) =>
      set((state) =>
        commit(
          quantity <= 0
            ? state.items.filter((item) => item.lineId !== lineId)
            : state.items.map((item) => (item.lineId === lineId ? { ...item, quantity: clampQuantity(quantity) } : item))
        )
      ),

    clearCart: () => set(commit([])),

    openDrawer: () => set({ isDrawerOpen: true }),
    closeDrawer: () => set({ isDrawerOpen: false }),

    hydrate: () => {
      const items = loadCart()
      const favorites = readJSON<string[]>(FAVORITES_KEY, []).filter((id) => typeof id === 'string' && getProduct(id))
      set({ items, ...calculateTotals(items), favorites })
    },

    toggleFavorite: (productId) =>
      set((state) =>
        saveFavorites(
          state.favorites.includes(productId)
            ? state.favorites.filter((id) => id !== productId)
            : [...state.favorites, productId]
        )
      ),

    removeFavorite: (productId) => set((state) => saveFavorites(state.favorites.filter((id) => id !== productId))),

    isFavorite: (productId) => get().favorites.includes(productId),
  }
})

/** Storage keys, so other tabs can be kept in sync. */
export const STORAGE_KEYS = [CART_KEY, FAVORITES_KEY]
