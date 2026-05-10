/**
 * LayoutClient Component
 * Client-side layout wrapper for interactive components
 */

'use client'

import React, { useEffect, useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { CartDrawer } from '@/components/CartDrawer'
import { OrderModal } from '@/components/OrderModal'
import { useCartStore } from '@/lib/cartStore'

interface LayoutClientProps {
  children: React.ReactNode
}

export function LayoutClient({ children }: LayoutClientProps) {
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
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <CartDrawer onOrderClick={() => setIsOrderModalOpen(true)} />
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        cartItems={cartItems}
        onSuccess={handleOrderSuccess}
      />
    </>
  )
}
