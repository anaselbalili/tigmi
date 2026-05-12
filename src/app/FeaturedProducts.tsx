/**
 * FeaturedProducts Component
 * Grid display of all 6 handcrafted products
 */

'use client'

import React, { useState } from 'react'
import { PRODUCTS } from '@/lib/data'
import { ProductCard } from '@/components/ProductCard'
import { OrderModal } from '@/components/OrderModal'
import type { Product } from '@/types'

export function FeaturedProducts() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  return (
    <>
      <section id="featured-products" className="bg-tigmi-sand py-20">
        <div className="max-w-[100rem] mx-auto px-3 sm:px-4 lg:px-4">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-tigmi-gold font-garamond text-lg tracking-widest mb-2">
              Our Artisans
            </p>
            <h2 className="font-garamond text-4xl md:text-5xl font-bold text-tigmi-dark">
              Handpicked for Your Home
            </h2>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOrderCustom={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Order Modal */}
      <OrderModal
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct || undefined}
      />
    </>
  )
}
