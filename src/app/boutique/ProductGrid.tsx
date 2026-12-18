'use client'

import { AnimatePresence, motion } from 'framer-motion'
import type { Product } from '@/types'
import { ProductArchCard } from '@/components/ProductArchCard'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Shop grid. When the filter or the sort order changes, cards glide to their new place,
 * leaving cards fade out and new ones fade in, instead of the grid jumping.
 */
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="mt-8 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 xl:grid-cols-4">
      <AnimatePresence mode="popLayout" initial={false}>
        {products.map((product, index) => (
          <motion.li
            key={product.id}
            layout
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
            transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease, layout: { duration: 0.5, ease } }}
            className="flex w-full justify-center"
          >
            <ProductArchCard product={product} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
