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
import { useCartStore } from '@/lib/cartStore'

interface LayoutClientProps {
  children: React.ReactNode
  footer: React.ReactNode
}

export function LayoutClient({ children, footer }: LayoutClientProps) {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)
  const cartItems = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clearCart)
  const hydrateFavorites = useCartStore((state) => state.hydrateFavorites)

  useEffect(() => {
    hydrateFavorites()
  }, [hydrateFavorites])

  const handleOrderSuccess = () => {
    clearCart()
    setIsOrderModalOpen(false)
  }

  return (
    // reducedMotion="user": every framer animation is skipped when the OS asks for reduced motion.
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">{children}</main>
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
