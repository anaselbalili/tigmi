/**
 * Tigmi Cart Store
 * Zustand store for managing shopping cart state and actions
 */

'use client'

import { create } from 'zustand'
import type { CartItem, CartStore } from '@/types'

export const cartLineId = (productId: string, color?: string) => `${productId}::${color ?? ''}`

export const useCartStore = create<CartStore>((set, get) => {
  const calculateTotals = (items: CartItem[]) => ({
    totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
    totalMAD: items.reduce((sum, item) => sum + item.product.priceMAD * item.quantity, 0),
    totalEUR: items.reduce((sum, item) => sum + item.product.priceEUR * item.quantity, 0),
  })

  const loadFavorites = () => {
    if (typeof window === 'undefined') return []

    try {
      const saved = window.localStorage.getItem('tigmi-favorites')
      return saved ? (JSON.parse(saved) as string[]) : []
    } catch {
      return []
    }
  }

  const persistFavorites = (favorites: string[]) => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('tigmi-favorites', JSON.stringify(favorites))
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
        const nextItems = exists
          ? state.items.map((item) =>
              item.lineId === lineId ? { ...item, quantity: item.quantity + quantity } : item
            )
          : [...state.items, { lineId, product, quantity, color }]
        return { items: nextItems, ...calculateTotals(nextItems) }
      })
    },

    removeItem: (lineId) => {
      set((state) => {
        const nextItems = state.items.filter((item) => item.lineId !== lineId)
        return { items: nextItems, ...calculateTotals(nextItems) }
      })
    },

    updateQuantity: (lineId, quantity) => {
      set((state) => {
        const nextItems =
          quantity <= 0
            ? state.items.filter((item) => item.lineId !== lineId)
            : state.items.map((item) => (item.lineId === lineId ? { ...item, quantity } : item))
        return { items: nextItems, ...calculateTotals(nextItems) }
      })
    },

    clearCart: () => {
      set({ items: [], ...calculateTotals([]) })
    },

    openDrawer: () => {
      set({ isDrawerOpen: true })
    },

    closeDrawer: () => {
      set({ isDrawerOpen: false })
    },

    hydrateFavorites: () => {
      set({ favorites: loadFavorites() })
    },

    toggleFavorite: (productId) => {
      set((state) => {
        const nextFavorites = state.favorites.includes(productId)
          ? state.favorites.filter((id) => id !== productId)
          : [...state.favorites, productId]

        persistFavorites(nextFavorites)
        return { favorites: nextFavorites }
      })
    },

    removeFavorite: (productId) => {
      set((state) => {
        const nextFavorites = state.favorites.filter((id) => id !== productId)
        persistFavorites(nextFavorites)
        return { favorites: nextFavorites }
      })
    },

    isFavorite: (productId) => get().favorites.includes(productId),
  }
})
