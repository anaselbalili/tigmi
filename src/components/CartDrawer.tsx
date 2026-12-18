'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { ShoppingBag, X } from 'lucide-react'
import { useCartStore } from '@/lib/cartStore'
import { formatMAD } from '@/lib/products'
import { CartItem } from './CartItem'

/** Right-hand drawer with the cart contents. */
export function CartDrawer({ onOrderClick }: { onOrderClick?: () => void }) {
  const items = useCartStore((state) => state.items)
  const isDrawerOpen = useCartStore((state) => state.isDrawerOpen)
  const closeDrawer = useCartStore((state) => state.closeDrawer)
  const totalItems = useCartStore((state) => state.totalItems)
  const totalMAD = useCartStore((state) => state.totalMAD)

  useEffect(() => {
    if (!isDrawerOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeDrawer()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isDrawerOpen, closeDrawer])

  if (!isDrawerOpen) return null

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/50" onClick={closeDrawer} role="presentation" />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Panier"
        className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col overflow-hidden bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between bg-tigmi-dark p-4 text-tigmi-gold">
          <h2 className="font-garamond text-2xl font-semibold">Votre panier ({totalItems})</h2>
          <button
            type="button"
            onClick={closeDrawer}
            className="text-tigmi-gold transition-colors hover:text-white"
            aria-label="Fermer le panier"
          >
            <X size={24} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="mb-4 text-tigmi-border" size={48} />
            <h3 className="mb-2 font-garamond text-xl text-tigmi-dark">Votre panier est vide</h3>
            <p className="mb-6 text-tigmi-stone">Découvrez nos pièces façonnées à la main.</p>
            <Link
              href="/boutique"
              onClick={closeDrawer}
              className="rounded-full bg-[#944C22] px-6 py-2.5 font-inter font-medium text-white hover:opacity-90"
            >
              Voir la boutique
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4" data-lenis-prevent>
              {items.map((item) => (
                <CartItem key={item.lineId} item={item} onNavigate={closeDrawer} />
              ))}
            </div>

            <div className="space-y-3 border-t-2 border-tigmi-border bg-tigmi-sand p-4">
              <div className="flex justify-between font-inter">
                <span className="text-tigmi-stone">Sous-total</span>
                <span className="font-semibold text-tigmi-dark">{formatMAD(totalMAD)}</span>
              </div>
              <p className="text-xs text-tigmi-stone">Livraison confirmée avec vous après la commande.</p>
              <button
                type="button"
                onClick={() => {
                  closeDrawer()
                  onOrderClick?.()
                }}
                className="w-full rounded-full bg-[#944C22] py-3 font-inter font-semibold text-white transition-opacity hover:opacity-90"
              >
                Commander
              </button>
              <Link
                href="/panier"
                onClick={closeDrawer}
                className="block text-center font-inter text-sm font-medium text-[#944C22] hover:underline"
              >
                Voir le panier
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
