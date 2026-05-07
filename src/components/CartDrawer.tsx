/**
 * CartDrawer Component
 * Right-sliding drawer showing cart items and order summary
 */

'use client'

import React from 'react'
import { X, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/lib/cartStore'
import { CartItem } from './CartItem'
import { Button } from './Button'

interface CartDrawerProps {
  onOrderClick?: () => void
  className?: string
}

export function CartDrawer({ onOrderClick, className = '' }: CartDrawerProps) {
  const items = useCartStore((state) => state.items)
  const isDrawerOpen = useCartStore((state) => state.isDrawerOpen)
  const closeDrawer = useCartStore((state) => state.closeDrawer)
  const clearCart = useCartStore((state) => state.clearCart)
  const totalItems = useCartStore((state) => state.totalItems)
  const totalMAD = useCartStore((state) => state.totalMAD)
  const totalEUR = useCartStore((state) => state.totalEUR)

  if (!isDrawerOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={closeDrawer}
        role="presentation"
      />

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col overflow-hidden ${className}`}
      >
        {/* Header */}
        <div className="bg-tigmi-dark text-tigmi-gold p-4 flex items-center justify-between">
          <h2 className="font-garamond text-2xl font-semibold">
            Your Cart ({totalItems})
          </h2>
          <button
            onClick={closeDrawer}
            className="text-tigmi-gold hover:text-white transition-colors"
            aria-label="Close cart drawer"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="text-tigmi-border mb-4" size={48} />
            <h3 className="font-garamond text-lg text-tigmi-dark mb-2">
              Your cart is empty
            </h3>
            <p className="text-tigmi-stone mb-6">
              Explore our collection of handcrafted Moroccan treasures
            </p>
            <Button variant="primary" onClick={closeDrawer}>
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-4">
              {items.map((item) => (
                <CartItem key={item.product.id} item={item} />
              ))}
            </div>

            {/* Footer */}
            <div className="border-t-2 border-tigmi-border p-4 space-y-3 bg-tigmi-sand">
              {/* Subtotal */}
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-tigmi-stone">Subtotal (MAD):</span>
                  <span className="font-semibold text-tigmi-dark">{totalMAD}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-tigmi-stone">Subtotal (EUR):</span>
                  <span className="font-semibold text-tigmi-dark">€{totalEUR}</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="space-y-2 pt-2">
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => {
                    onOrderClick?.()
                    closeDrawer()
                  }}
                >
                  Place Order
                </Button>
                <button
                  onClick={clearCart}
                  className="w-full text-tigmi-stone hover:text-tigmi-terracotta transition-colors text-sm font-medium"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  )
}
