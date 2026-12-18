'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, X } from 'lucide-react'
import type { CartItem as CartItemType } from '@/types'
import { useCartStore } from '@/lib/cartStore'
import { formatMAD } from '@/lib/products'

/** One cart line: photo, name, colour, quantity stepper, line total. */
export function CartItem({ item, onNavigate }: { item: CartItemType; onNavigate?: () => void }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const { product } = item
  const href = `/produits/${product.id}`

  return (
    <div className="flex gap-4 border-b border-tigmi-border py-4 last:border-0">
      <Link
        href={href}
        onClick={onNavigate}
        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F3EEE7]"
        tabIndex={-1}
        aria-hidden
      >
        <Image src={product.images[0]} alt="" fill sizes="80px" className="object-cover" />
      </Link>

      <div className="min-w-0 flex-1">
        <h4 className="font-garamond text-base font-semibold leading-tight text-tigmi-dark">
          <Link href={href} onClick={onNavigate} className="hover:text-[#944C22]">
            {product.name}
          </Link>
        </h4>
        <p className="mt-0.5 text-xs text-tigmi-stone">
          {item.color ? `Couleur : ${item.color}` : `${product.artisan}, ${product.region}`}
        </p>

        <div className="mt-2 flex w-fit items-center gap-2 rounded-full bg-tigmi-sand px-2 py-1">
          <button
            type="button"
            onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
            className="text-tigmi-stone transition-colors hover:text-tigmi-terracotta"
            aria-label={`Retirer un ${product.name}`}
          >
            <Minus size={15} />
          </button>
          <span className="min-w-[20px] text-center text-sm font-semibold text-tigmi-dark" aria-live="polite">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
            className="text-tigmi-stone transition-colors hover:text-tigmi-terracotta"
            aria-label={`Ajouter un ${product.name}`}
          >
            <Plus size={15} />
          </button>
        </div>
      </div>

      <div className="flex flex-col items-end justify-between">
        <button
          type="button"
          onClick={() => removeItem(item.lineId)}
          className="text-tigmi-stone transition-colors hover:text-tigmi-terracotta"
          aria-label={`Supprimer ${product.name} du panier`}
        >
          <X size={18} />
        </button>
        <p className="whitespace-nowrap text-sm font-semibold text-tigmi-dark">
          {formatMAD(product.priceMAD * item.quantity)}
        </p>
      </div>
    </div>
  )
}
