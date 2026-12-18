/**
 * LayoutClient Component
 * Client-side layout wrapper for interactive components
 */

'use client'

import React, { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { SmoothScroll } from '@/components/SmoothScroll'
import { Navbar } from '@/components/Navbar'
import { CartDrawer } from '@/components/CartDrawer'
import { OrderModal } from '@/components/OrderModal'
import { STORAGE_KEYS, useCartStore } from '@/lib/cartStore'

interface LayoutClientProps {
  children: React.ReactNode
  footer: React.ReactNode
}

export function LayoutClient({ children, footer }: LayoutClientProps) {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)
  const cartItems = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clearCart)
  const hydrate = useCartStore((state) => state.hydrate)

  useEffect(() => {
    hydrate()
    // Keep several open tabs in sync.
    const onStorage = (e: StorageEvent) => {
      if (e.key && STORAGE_KEYS.includes(e.key)) hydrate()
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [hydrate])

  // Keep the modal open on success: it shows the order number.
  const handleOrderSuccess = () => clearCart()

  return (
    // reducedMotion="user": every framer animation is skipped when the OS asks for reduced motion.
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <Navbar />
      <main id="contenu" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      {footer}
      <CartDrawer onOrderClick={() => setIsOrderModalOpen(true)} />
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        cartItems={cartItems}
        onSuccess={handleOrderSuccess}
      />
    </MotionConfig>
  )
}
