/**
 * Tigmi Cart Store
 * Zustand store for managing shopping cart state and actions
 */

'use client'

import { create } from 'zustand'
import type { Product, CartItem, CartStore } from '@/types'

export const useCartStore = create<CartStore>((set, get) => {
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

    addItem: (product, note) => {
      set((state) => {
        const existingItem = state.items.find((item) => item.product.id === product.id)

        if (existingItem) {
          return {
            items: state.items.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          }
        }

        return {
          items: [...state.items, { product, quantity: 1, note }],
        }
      })
    },

    removeItem: (productId) => {
      set((state) => ({
        items: state.items.filter((item) => item.product.id !== productId),
      }))
    },

    updateQuantity: (productId, quantity) => {
      set((state) => ({
        items:
          quantity <= 0
            ? state.items.filter((item) => item.product.id !== productId)
            : state.items.map((item) =>
                item.product.id === productId
                  ? { ...item, quantity }
                  : item
              ),
      }))
    },

    clearCart: () => {
      set({ items: [] })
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

    get totalItems() {
      return get().items.reduce((sum, item) => sum + item.quantity, 0)
    },

    get totalMAD() {
      return get().items.reduce((sum, item) => sum + item.product.priceMAD * item.quantity, 0)
    },

    get totalEUR() {
      return get().items.reduce((sum, item) => sum + item.product.priceEUR * item.quantity, 0)
    },
  }
})
