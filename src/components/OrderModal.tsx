/**
 * OrderModal Component
 * Modal form for placing orders with product/cart details
 */

'use client'

import React, { useEffect, useState } from 'react'
import { X, CheckCircle } from 'lucide-react'
import type { Product, OrderFormData, CartItem } from '@/types'
import { Button } from './Button'

interface OrderModalProps {
  isOpen: boolean
  onClose: () => void
  product?: Product
  cartItems?: CartItem[]
  onSuccess?: () => void
  className?: string
  initialSpecialRequests?: string
}

export function OrderModal({
  isOpen,
  onClose,
  product,
  cartItems,
  onSuccess,
  className = '',
  initialSpecialRequests = '',
}: OrderModalProps) {
  const [formData, setFormData] = useState<OrderFormData>({
    fullName: '',
    email: '',
    whatsapp: '',
    city: '',
    country: '',
    specialRequests: initialSpecialRequests,
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isOpen) return
    setFormData((prev) => ({ ...prev, specialRequests: initialSpecialRequests }))
  }, [initialSpecialRequests, isOpen])

  if (!isOpen) return null

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formData,
          product,
          cartItems,
          itemCount: product ? 1 : cartItems?.reduce((sum, item) => sum + item.quantity, 0) || 0,
          totalMAD,
          totalEUR,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit order.')
      }

      setIsSubmitted(true)
      onSuccess?.()
      setTimeout(() => {
        onClose()
        setIsSubmitted(false)
        setFormData({
          fullName: '',
          email: '',
          whatsapp: '',
          city: '',
          country: '',
          specialRequests: '',
        })
      }, 2000)
    } catch (err) {
      setError((err as Error).message || 'Unable to submit order, please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const totalMAD = product
    ? product.priceMAD
    : cartItems?.reduce((sum, item) => sum + item.product.priceMAD * item.quantity, 0) || 0

  const totalEUR = product
    ? product.priceEUR
    : cartItems?.reduce((sum, item) => sum + item.product.priceEUR * item.quantity, 0) || 0

  const itemCount = product ? 1 : cartItems?.reduce((sum, item) => sum + item.quantity, 0) || 0
  const title = product ? product.name : `Cart Order (${itemCount} items)`

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
        role="presentation"
      />

      {/* Modal */}
      <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${className}`}>
        <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="bg-tigmi-dark text-tigmi-gold p-6 flex items-center justify-between sticky top-0">
            <div>
              <h2 className="font-garamond text-2xl font-semibold">Place Your Order</h2>
              <p className="text-tigmi-sand text-sm mt-1">— Tigmi</p>
            </div>
            <button
              onClick={onClose}
              className="text-tigmi-gold hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
          </div>

          {isSubmitted ? (
            // Success State
            <div className="p-8 flex flex-col items-center justify-center text-center min-h-96">
              <CheckCircle className="text-tigmi-gold mb-4" size={64} />
              <h3 className="font-garamond text-2xl font-semibold text-tigmi-dark mb-2">
                Shukran!
              </h3>
              <p className="text-tigmi-stone mb-4">
                We'll contact you within 24 hours to confirm your order
              </p>
              <p className="text-sm text-tigmi-stone">
                Order details have been sent to {formData.email}
              </p>
            </div>
          ) : (
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Form */}
              <form onSubmit={handleSubmit} className="md:col-span-2 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-tigmi-dark mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border-2 border-tigmi-border rounded-lg focus:outline-none focus:border-tigmi-gold"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-tigmi-dark mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border-2 border-tigmi-border rounded-lg focus:outline-none focus:border-tigmi-gold"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-tigmi-dark mb-1">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="+212..."
                    required
                    className="w-full px-3 py-2 border-2 border-tigmi-border rounded-lg focus:outline-none focus:border-tigmi-gold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-tigmi-dark mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border-2 border-tigmi-border rounded-lg focus:outline-none focus:border-tigmi-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-tigmi-dark mb-1">
                      Country *
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border-2 border-tigmi-border rounded-lg focus:outline-none focus:border-tigmi-gold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-tigmi-dark mb-1">
                    Special Requests
                  </label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Any custom modifications, color preferences, or special requests..."
                    className="w-full px-3 py-2 border-2 border-tigmi-border rounded-lg focus:outline-none focus:border-tigmi-gold resize-none"
                  />
                </div>

                {error && (
                  <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full sm:w-auto"
                    onClick={onClose}
                  >
                    Cancel Order
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending order...' : 'Send Order Request'}
                  </Button>
                </div>
              </form>

              {/* Order Summary Sidebar */}
              <div className="md:col-span-1">
                <div className="bg-tigmi-sand border-2 border-tigmi-border rounded-lg p-4 sticky top-20">
                  <h3 className="font-garamond font-semibold text-tigmi-dark mb-4">
                    Order Summary
                  </h3>

                  {product ? (
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-tigmi-stone">{product.name}</span>
                        <span className="font-semibold text-tigmi-dark">x1</span>
                      </div>
                      <p className="text-xs text-tigmi-stone">
                        by {product.artisan}, {product.region}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2 mb-4">
                      {cartItems?.map((item) => (
                        <div key={item.product.id} className="flex justify-between text-sm">
                          <span className="text-tigmi-stone">
                            {item.product.name} x{item.quantity}
                          </span>
                          <span className="font-semibold text-tigmi-dark">
                            {item.product.priceMAD * item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="border-t-2 border-tigmi-border pt-4 space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-tigmi-stone">Total (MAD):</span>
                      <span className="font-semibold text-tigmi-dark">{totalMAD}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-tigmi-stone">Total (EUR):</span>
                      <span className="font-semibold text-tigmi-dark">€{totalEUR}</span>
                    </div>
                  </div>

                  <p className="text-xs text-tigmi-stone mt-4 text-center">
                    Shipping & taxes calculated at checkout
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
