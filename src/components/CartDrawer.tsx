'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, X } from 'lucide-react'
import { useCartStore } from '@/lib/cartStore'
import { ORDER_COPY } from '@/lib/orderMode'
import { formatMAD } from '@/lib/products'
import { CartItem } from './CartItem'
import { useDialog } from './useDialog'

const ease = [0.22, 1, 0.36, 1] as const

/** Right-hand drawer with the cart contents; slides in, lines animate in and out. */
export function CartDrawer({ onOrderClick }: { onOrderClick?: () => void }) {
  const panelRef = useRef<HTMLElement>(null)
  const items = useCartStore((state) => state.items)
  const isDrawerOpen = useCartStore((state) => state.isDrawerOpen)
  const closeDrawer = useCartStore((state) => state.closeDrawer)
  const totalItems = useCartStore((state) => state.totalItems)
  const totalMAD = useCartStore((state) => state.totalMAD)

  useDialog(isDrawerOpen, closeDrawer, panelRef)

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px]"
            onClick={closeDrawer}
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />

          <motion.aside
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Panier"
            className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-md flex-col overflow-hidden bg-white shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease }}
          >
            <div className="flex items-center justify-between bg-tigmi-dark px-4 py-4 text-tigmi-gold pt-[max(1rem,env(safe-area-inset-top))]">
              <h2 className="font-garamond text-2xl font-semibold">Votre panier ({totalItems})</h2>
              <button
                type="button"
                onClick={closeDrawer}
                className="-m-2 rounded-full p-2 text-tigmi-gold transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-tigmi-gold"
                aria-label="Fermer le panier"
              >
                <X size={24} />
              </button>
            </div>

            {items.length === 0 ? (
              <motion.div
                className="flex flex-1 flex-col items-center justify-center p-8 text-center"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.4, ease }}
              >
                <ShoppingBag className="mb-4 text-tigmi-border" size={48} aria-hidden />
                <h3 className="mb-2 font-garamond text-xl text-tigmi-dark">Votre panier est vide</h3>
                <p className="mb-6 text-tigmi-stone">Découvrez nos pièces façonnées à la main.</p>
                <Link
                  href="/boutique"
                  onClick={closeDrawer}
                  className="rounded-full bg-[#944C22] px-6 py-3 font-inter font-medium text-white transition hover:opacity-90 active:scale-[0.98]"
                >
                  Voir la boutique
                </Link>
              </motion.div>
            ) : (
              <>
                <ul className="cart-lines flex-1 overflow-y-auto overscroll-contain px-4" data-lenis-prevent>
                  <AnimatePresence initial={false}>
                    {items.map((item, index) => (
                      <motion.li
                        key={item.lineId}
                        layout
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0, transition: { delay: 0.12 + index * 0.05, duration: 0.35, ease } }}
                        exit={{ opacity: 0, x: 40, height: 0, transition: { duration: 0.28, ease } }}
                        className="overflow-hidden"
                      >
                        <CartItem item={item} onNavigate={closeDrawer} />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="space-y-3 border-t-2 border-tigmi-border bg-tigmi-sand p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                  <div className="flex justify-between font-inter">
                    <span className="text-tigmi-stone">Sous-total</span>
                    <motion.span
                      key={totalMAD}
                      initial={{ opacity: 0.4, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-semibold tabular-nums text-tigmi-dark"
                    >
                      {formatMAD(totalMAD)}
                    </motion.span>
                  </div>
                  <p className="text-xs text-tigmi-stone">{ORDER_COPY.cartNote}</p>
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer()
                      onOrderClick?.()
                    }}
                    className="w-full rounded-full bg-[#944C22] py-3 font-inter font-semibold text-white transition hover:opacity-90 active:scale-[0.99]"
                  >
                    {ORDER_COPY.cta}
                  </button>
                  <Link
                    href="/panier"
                    onClick={closeDrawer}
                    className="block py-1 text-center font-inter text-sm font-medium text-[#944C22] hover:underline"
                  >
                    Voir le panier
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
