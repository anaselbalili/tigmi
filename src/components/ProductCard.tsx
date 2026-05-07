/**
 * ProductCard Component
 * Displays individual product with image, details, price, and action buttons
 */

'use client'

import React from 'react'
import { ShoppingCart, Heart, HeartOff, Zap, Wind, Leaf, Hammer } from 'lucide-react'
import type { Product } from '@/types'
import { Button } from './Button'
import { useCartStore } from '@/lib/cartStore'

interface ProductCardProps {
  product: Product
  onOrderCustom?: (product: Product) => void
  className?: string
}

const categoryIcons: Record<Product['category'], React.ReactNode> = {
  mirrors: <Zap size={24} />,
  rugs: <Wind size={24} />,
  pottery: <Leaf size={24} />,
  lanterns: <Hammer size={24} />,
  baskets: <Hammer size={24} />,
}

const categoryColors: Record<Product['category'], string> = {
  mirrors: 'bg-tigmi-teal',
  rugs: 'bg-tigmi-leather',
  pottery: 'bg-tigmi-gold',
  lanterns: 'bg-tigmi-terracotta',
  baskets: 'bg-tigmi-stone',
}

export function ProductCard({ product, onOrderCustom, className = '' }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const openDrawer = useCartStore((state) => state.openDrawer)
  const isFavorite = useCartStore((state) => state.favorites.includes(product.id))
  const toggleFavorite = useCartStore((state) => state.toggleFavorite)

  const handleAddToCart = () => {
    addItem(product)
    openDrawer()
  }

  return (
    <div className={`relative bg-white border-2 border-tigmi-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow ${className}`}>
      <button
        type="button"
        onClick={() => toggleFavorite(product.id)}
        aria-pressed={isFavorite}
        className="absolute top-4 right-4 z-10 rounded-full bg-white/90 p-2 text-tigmi-dark shadow-sm hover:bg-tigmi-gold hover:text-white transition-colors"
      >
        {isFavorite ? <Heart size={18} className="text-tigmi-terracotta" /> : <HeartOff size={18} />}
      </button>

      {/* Image Placeholder */}
      <div className="w-full h-48 bg-linear-to-br from-tigmi-leather/20 to-tigmi-leather/10 flex items-center justify-center">
        <div className="text-tigmi-stone/40">{categoryIcons[product.category]}</div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Category Badge */}
        <div className="flex gap-2">
          <span className={`${categoryColors[product.category]} text-white text-xs font-semibold px-2.5 py-1 rounded-full`}>
            {product.category}
          </span>
        </div>

        {/* Product Name */}
        <h3 className="font-garamond text-xl font-semibold text-tigmi-dark">{product.name}</h3>

        {/* Artisan & Region */}
        <p className="text-tigmi-stone text-sm">
          by {product.artisan}, {product.region}
        </p>

        {/* Price */}
        <p className="text-tigmi-terracotta font-semibold text-lg">
          {product.priceMAD} MAD / €{product.priceEUR}
        </p>

        {/* Description */}
        <p className="text-tigmi-stone text-sm leading-snug max-h-12 overflow-hidden">{product.description}</p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 pt-2">
          <Button
            variant="primary"
            size="sm"
            className="flex-1 flex items-center justify-center gap-1"
            onClick={handleAddToCart}
          >
            <ShoppingCart size={16} />
            <span className="hidden sm:inline">Add to Cart</span>
            <span className="sm:hidden">Add</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onOrderCustom?.(product)}
          >
            <span className="hidden sm:inline">Order Custom</span>
            <span className="sm:hidden">Custom</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
