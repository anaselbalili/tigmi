/**
 * Cart Page
 * Full-page cart view with items and order summary
 */

'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useCartStore } from '@/lib/cartStore'
import { CartItem } from '@/components/CartItem'
import { Button } from '@/components/Button'
import { OrderModal } from '@/components/OrderModal'

export default function CartPage() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)
  const items = useCartStore((state) => state.items)
  const totalMAD = useCartStore((state) => state.totalMAD)
  const totalEUR = useCartStore((state) => state.totalEUR)
  const clearCart = useCartStore((state) => state.clearCart)

  return (
    <>
      <div className="bg-tigmi-sand min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="font-garamond text-4xl md:text-5xl font-bold text-tigmi-dark">
              Shopping Cart
            </h1>
            <p className="text-tigmi-stone mt-2">
              Review your items and proceed to checkout
            </p>
          </div>

          {items.length === 0 ? (
            // Empty Cart State
            <div className="bg-white border-2 border-tigmi-border rounded-xl p-12 text-center">
              <h2 className="font-garamond text-2xl font-semibold text-tigmi-dark mb-4">
                Your cart is empty
              </h2>
              <p className="text-tigmi-stone mb-6">
                Explore our collection of handcrafted Moroccan treasures
              </p>
              <Link href="/">
                <Button variant="primary" size="lg">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          ) : (
            // Cart Content
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items - Left Column */}
              <div className="lg:col-span-2">
                <div className="bg-white border-2 border-tigmi-border rounded-xl p-6 space-y-2">
                  {items.map((item) => (
                    <CartItem key={item.product.id} item={item} />
                  ))}
                </div>
              </div>

              {/* Order Summary - Right Column */}
              <div className="lg:col-span-1">
                <div className="bg-white border-2 border-tigmi-border rounded-xl p-6 sticky top-20 space-y-6">
                  {/* Summary Title */}
                  <h3 className="font-garamond text-2xl font-semibold text-tigmi-dark">
                    Order Summary
                  </h3>

                  {/* Totals */}
                  <div className="space-y-3 border-t border-b border-tigmi-border py-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-tigmi-stone">Item Count:</span>
                      <span className="font-semibold text-tigmi-dark">
                        {items.reduce((sum, item) => sum + item.quantity, 0)} items
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-tigmi-stone">Subtotal (MAD):</span>
                      <span className="font-semibold text-tigmi-dark">{totalMAD}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-tigmi-stone">Subtotal (EUR):</span>
                      <span className="font-semibold text-tigmi-dark">€{totalEUR}</span>
                    </div>
                  </div>

                  <p className="text-xs text-tigmi-stone text-center">
                    Shipping & taxes will be calculated at checkout
                  </p>

                  {/* Buttons */}
                  <div className="space-y-3">
                    <Button
                      variant="primary"
                      className="w-full"
                      onClick={() => setIsOrderModalOpen(true)}
                    >
                      Place Order
                    </Button>
                    <Link href="/" className="block">
                      <Button variant="outline" className="w-full">
                        Continue Shopping
                      </Button>
                    </Link>
                    <button
                      onClick={clearCart}
                      className="w-full text-tigmi-stone hover:text-tigmi-terracotta transition-colors text-sm font-medium py-2"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Order Modal */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        cartItems={items}
      />
    </>
  )
}
