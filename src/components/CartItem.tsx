/**
 * CartItem Component
 * Displays a single item in the cart with quantity controls
 */

'use client'

import React from 'react'
import { Plus, Minus, X } from 'lucide-react'
import type { CartItem as CartItemType } from '@/types'
import { useCartStore } from '@/lib/cartStore'

interface CartItemProps {
  item: CartItemType
  className?: string
}

export function CartItem({ item, className = '' }: CartItemProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  const handleIncrease = () => {
    updateQuantity(item.product.id, item.quantity + 1)
  }

  const handleDecrease = () => {
    updateQuantity(item.product.id, item.quantity - 1)
  }

  const handleRemove = () => {
    removeItem(item.product.id)
  }

  const totalMAD = item.product.priceMAD * item.quantity
  const totalEUR = item.product.priceEUR * item.quantity

  return (
    <div className={`flex gap-4 py-4 border-b border-tigmi-border last:border-0 ${className}`}>
      {/* Product Image Placeholder */}
      <div className="w-16 h-16 bg-tigmi-leather/10 rounded-lg flex-shrink-0 flex items-center justify-center">
        <span className="text-tigmi-stone text-xs text-center px-1">
          {item.product.category}
        </span>
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <h4 className="font-garamond font-semibold text-tigmi-dark text-sm mb-1">
          {item.product.name}
        </h4>
        <p className="text-tigmi-stone text-xs mb-2">
          {item.product.artisan}, {item.product.region}
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2 bg-tigmi-sand rounded-lg w-fit px-2 py-1">
          <button
            onClick={handleDecrease}
            className="text-tigmi-stone hover:text-tigmi-terracotta transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus size={16} />
          </button>
          <span className="text-tigmi-dark font-semibold min-w-[20px] text-center text-sm">
            {item.quantity}
          </span>
          <button
            onClick={handleIncrease}
            className="text-tigmi-stone hover:text-tigmi-terracotta transition-colors"
            aria-label="Increase quantity"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Price & Remove */}
      <div className="flex flex-col items-end justify-between">
        <button
          onClick={handleRemove}
          className="text-tigmi-stone hover:text-tigmi-terracotta transition-colors flex-shrink-0"
          aria-label="Remove item"
        >
          <X size={20} />
        </button>
        <div className="text-right">
          <p className="font-semibold text-tigmi-dark text-sm">
            {totalMAD} MAD
          </p>
          <p className="text-tigmi-stone text-xs">
            €{totalEUR}
          </p>
        </div>
      </div>
    </div>
  )
}
