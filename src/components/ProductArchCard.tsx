'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, ShoppingCart } from 'lucide-react'
import type { Product } from '@/types'
import { useCartStore } from '@/lib/cartStore'
import { formatMAD } from '@/lib/products'

/** Arch-shaped product card used on the home page, the shop, favourites and "similar products". */
export function ProductArchCard({ product }: { product: Product }) {
  const href = `/produits/${product.id}`
  const isFavorite = useCartStore((state) => state.favorites.includes(product.id))
  const toggleFavorite = useCartStore((state) => state.toggleFavorite)
  const addItem = useCartStore((state) => state.addItem)
  const openDrawer = useCartStore((state) => state.openDrawer)

  return (
    <article className="group flex h-full w-full max-w-[348px] flex-col overflow-hidden rounded-t-[220px] rounded-b-[22px] border border-[#E6B79C] bg-white/90 shadow-sm transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-xl motion-reduce:hover:translate-y-0">
      <div className="relative px-5 pb-4 pt-6">
        <Link href={href} className="relative block aspect-[308/290] w-full overflow-hidden rounded-t-[220px] rounded-b-[6px]" tabIndex={-1} aria-hidden>
          <Image
            src={product.images[0]}
            alt=""
            fill
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
            sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 90vw"
          />
        </Link>
        <motion.button
          type="button"
          whileTap={{ scale: 0.8 }}
          onClick={() => toggleFavorite(product.id)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
          className="absolute bottom-7 right-8 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#582913] shadow-sm transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#944C22]"
        >
          <motion.span
            key={String(isFavorite)}
            initial={{ scale: isFavorite ? 0.4 : 1 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          >
            <Heart size={17} fill={isFavorite ? 'currentColor' : 'none'} className={isFavorite ? 'text-[#9D1A2A]' : ''} />
          </motion.span>
        </motion.button>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-6 text-center">
        <h3 className="font-cormorant-force text-[28px] font-semibold leading-[0.98] text-black">
          <Link href={href} className="hover:text-[#944C22] focus-visible:outline-none focus-visible:underline">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 font-inter text-[14px] leading-[1.35] text-[#3E2B22]">{product.description}</p>
        <p className="mt-3 font-inter text-xl font-semibold text-[#C16C2F]">{formatMAD(product.priceMAD)}</p>
        <div className="mt-4 flex items-center gap-2">
          <Link
            href={href}
            className="flex-1 rounded-full bg-[#944C22] px-5 py-2.5 text-center font-inter text-[15px] font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#944C22] focus-visible:ring-offset-2"
          >
            Explorer la pièce
          </Link>
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={() => {
              addItem(product)
              openDrawer()
            }}
            aria-label={`Ajouter ${product.name} au panier`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D28C64] text-[#944C22] transition-colors hover:bg-[#944C22] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#944C22]"
          >
            <ShoppingCart size={16} />
          </motion.button>
        </div>
      </div>
    </article>
  )
}
