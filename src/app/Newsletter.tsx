/**
 * Newsletter Component
 * Email signup section for newsletter
 */

'use client'

import React, { useState } from 'react'
import { Button } from '@/components/Button'

export function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Newsletter signup:', email)
    setEmail('')
  }

  return (
    <section id="contact" className="bg-tigmi-dark text-tigmi-sand py-16 md:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <h2 className="font-garamond text-4xl md:text-5xl font-bold text-tigmi-gold mb-4">
          Join the Tigmi Family
        </h2>

        <p className="text-tigmi-stone text-lg mb-8">
          Subscribe to receive exclusive collections, artisan stories, and special offers direct to your inbox.
        </p>

        {/* Email Form */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="px-4 py-3 rounded-lg bg-tigmi-sand text-tigmi-dark font-inter focus:outline-none focus:ring-2 focus:ring-tigmi-gold flex-1 max-w-xs"
          />
          <Button variant="primary" type="submit" size="md">
            Subscribe
          </Button>
        </form>

        <p className="text-tigmi-stone text-xs mt-6">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}
