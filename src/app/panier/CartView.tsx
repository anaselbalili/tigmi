'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { CartItem } from '@/components/CartItem'
import { OrderModal } from '@/components/OrderModal'
import { useCartStore } from '@/lib/cartStore'
import { formatMAD } from '@/lib/products'

export function CartView() {
  const [isOrderOpen, setIsOrderOpen] = useState(false)
  const items = useCartStore((state) => state.items)
  const totalItems = useCartStore((state) => state.totalItems)
  const totalMAD = useCartStore((state) => state.totalMAD)
  const clearCart = useCartStore((state) => state.clearCart)

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <h1 className="font-cormorant-force text-4xl font-semibold text-[#582913] md:text-5xl">Votre panier</h1>
        <p className="mt-2 font-inter text-[#7A5C4A]">
          {items.length ? `${totalItems} article${totalItems > 1 ? 's' : ''}` : 'Vérifiez vos pièces avant de commander.'}
        </p>

        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#E6B79C] bg-white/90 p-12 text-center">
            <ShoppingBag className="mx-auto mb-4 text-tigmi-border" size={48} aria-hidden />
            <h2 className="font-cormorant-force text-2xl font-semibold text-[#2D211D]">Votre panier est vide</h2>
            <p className="mt-2 font-inter text-[#7A5C4A]">Découvrez nos pièces façonnées à la main.</p>
            <Link
              href="/boutique"
              className="mt-6 inline-block rounded-full bg-[#944C22] px-8 py-3 font-inter font-medium text-white hover:opacity-90"
            >
              Voir la boutique
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="cart-lines rounded-2xl border border-[#E6B79C] bg-white/90 px-4 py-2 sm:px-6 lg:col-span-2">
              {items.map((item) => (
                <CartItem key={item.lineId} item={item} />
              ))}
            </div>

            <aside className="h-fit space-y-5 rounded-2xl border border-[#E6B79C] bg-white/90 p-6 lg:sticky lg:top-28">
              <h2 className="font-cormorant-force text-2xl font-semibold text-[#2D211D]">Récapitulatif</h2>
              <dl className="space-y-2 border-y border-[#EFD9CB] py-4 font-inter text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#7A5C4A]">Articles</dt>
                  <dd className="font-semibold text-[#2D211D]">{totalItems}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#7A5C4A]">Livraison</dt>
                  <dd className="text-[#2D211D]">Confirmée avec vous</dd>
                </div>
                <div className="flex justify-between pt-2 text-base">
                  <dt className="font-semibold text-[#2D211D]">Total</dt>
                  <dd className="font-semibold text-[#C16C2F]">{formatMAD(totalMAD)}</dd>
                </div>
              </dl>
              <p className="font-inter text-xs text-[#7A5C4A]">
                Pas de paiement en ligne : nous vous contactons sous 24 h pour confirmer la commande et la livraison.
              </p>
              <button
                type="button"
                onClick={() => setIsOrderOpen(true)}
                className="w-full rounded-full bg-[#944C22] py-3 font-inter font-semibold text-white transition-opacity hover:opacity-90"
              >
                Commander
              </button>
              <Link
                href="/boutique"
                className="block w-full rounded-full border border-[#944C22] py-3 text-center font-inter font-medium text-[#944C22] transition-colors hover:bg-[#944C22] hover:text-white"
              >
                Continuer mes achats
              </Link>
              <button
                type="button"
                onClick={clearCart}
                className="w-full py-1 font-inter text-sm text-[#7A5C4A] transition-colors hover:text-[#944C22]"
              >
                Vider le panier
              </button>
            </aside>
          </div>
        )}
      </div>

      <OrderModal
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        cartItems={items}
        onSuccess={clearCart}
      />
    </section>
  )
}
