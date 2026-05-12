'use client'

import React, { useEffect, useState } from 'react'
import { useCartStore } from '@/lib/cartStore'
import { ProductCard } from '@/components/ProductCard'
import { PRODUCTS } from '@/lib/data'
import { HERITAGE_ITEMS } from '@/lib/heritageProducts'

export function FavoritesSection() {
  const favorites = useCartStore((state) => state.favorites)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  /** Until mounted, match SSR (empty favorites) so grid/subcopy don't hydrate-mismatch localStorage. */
  const displayFavorites = mounted ? favorites : []
  const allProducts = [...PRODUCTS, ...HERITAGE_ITEMS]
  const favoriteProducts = allProducts.filter((product) => displayFavorites.includes(product.id))

  return (
    <section id="favorites" className="bg-white py-20">
      <div className="max-w-[100rem] mx-auto px-3 sm:px-4 lg:px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-tigmi-gold font-garamond text-lg tracking-widest mb-2">Favorites</p>
            <h2 className="font-garamond text-4xl md:text-5xl font-bold text-tigmi-dark">
              Your saved treasures
            </h2>
          </div>
          {displayFavorites.length > 0 && (
            <p className="text-tigmi-stone text-sm max-w-xl">
              These are the pieces you've saved to revisit. Tap the heart icon to remove items anytime.
            </p>
          )}
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="rounded-3xl border-2 border-tigmi-border bg-tigmi-sand p-10 text-center">
            <p className="text-tigmi-dark font-semibold text-xl mb-4">
              No favorites yet
            </p>
            <p className="text-tigmi-stone text-sm max-w-2xl mx-auto">
              Add products to your favorites by tapping the heart icon on any item. Your selections will stay saved in your browser.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
