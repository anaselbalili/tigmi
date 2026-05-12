/**
 * Tigmi Cart Store
 * Zustand store for managing shopping cart state and actions
 */

'use client'

import { create } from 'zustand'
import type { Product, CartItem, CartStore } from '@/types'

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

    addItem: (product, note) => {
      set((state) => {
        const existingItem = state.items.find((item) => item.product.id === product.id)

        if (existingItem) {
          const nextItems = state.items.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
          return {
            items: nextItems,
            ...calculateTotals(nextItems),
          }
        }

        const nextItems = [...state.items, { product, quantity: 1, note }]
        return {
          items: nextItems,
          ...calculateTotals(nextItems),
        }
      })
    },

    removeItem: (productId) => {
      set((state) => {
        const nextItems = state.items.filter((item) => item.product.id !== productId)
        return {
          items: nextItems,
          ...calculateTotals(nextItems),
        }
      })
    },

    updateQuantity: (productId, quantity) => {
      set((state) => {
        const nextItems =
          quantity <= 0
            ? state.items.filter((item) => item.product.id !== productId)
            : state.items.map((item) =>
                item.product.id === productId
                  ? { ...item, quantity }
                  : item
              )

        return {
          items: nextItems,
          ...calculateTotals(nextItems),
        }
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
