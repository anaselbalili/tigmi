/**
 * Navbar Component
 * Sticky header with logo, navigation links, and cart icon
 */

'use client'

import React, { useState } from 'react'
import { ShoppingCart, Heart, Menu, X } from 'lucide-react'
import { useCartStore } from '@/lib/cartStore'
import Image from 'next/image'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const totalItems = useCartStore((state) => state.totalItems)
  const favoriteCount = useCartStore((state) => state.favorites.length)
  const openDrawer = useCartStore((state) => state.openDrawer)

  const navLinks = [
    { label: 'Boutique', href: '#featured-products' },
    { label: 'Favoris', href: '#favorites' },
    { label: 'Notre histoire', href: '#our-story' },
    { label: 'Contact', href: '#contact' },
  ]

  const navLinkDesktopClassName =
    'font-prata text-[16px] text-tigmi-stone hover:text-tigmi-gold underline-offset-[6px] decoration-tigmi-gold/90 hover:underline transition-colors duration-300'

  const navLinkMobileClassName =
    'block text-center font-prata text-[16px] text-white hover:text-tigmi-gold underline-offset-[6px] decoration-tigmi-gold/90 hover:underline transition-all duration-300 hover:scale-[1.02] py-3 cursor-pointer'

  return (
    <nav
      className="sticky top-0 z-30 border-b border-tigmi-border/40 bg-[#F4F2ED] text-tigmi-dark shadow-sm"
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-6">
        <div className="flex items-center justify-between gap-4 py-4 sm:py-5 min-h-18">
          <div className="flex items-center justify-between gap-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image src="/logo.svg" alt="TIGMI Logo" width={74} height={61} />
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={navLinkDesktopClassName}
              >
                {link.label}
              </a>
            ))}
          </div>
</div>
          {/* Right Section */}
          <div className="flex items-center gap-8">
          

            <button
              onClick={openDrawer}
              className="relative text-tigmi-dark hover:text-tigmi-terracotta transition-colors"
              aria-label="Open cart"
            >
               <Image src="/bag.svg" alt="Bag" color='black' width={30} height={24} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
              <Image src="/auth.svg" alt="Bag" color='black' width={24} height={24} />



              {/* Favorites Icon (Optional) 
  <a
              href="#favorites"
              className="relative text-tigmi-sand hover:text-tigmi-gold transition-colors"
              aria-label="View favorites"
            >
              <Image src="/bag.svg" alt="Bag" color='black' width={34} height={34} />
              {favoriteCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-tigmi-terracotta text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {favoriteCount}
                </span>
              )}
            </a>*/}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-tigmi-dark hover:text-tigmi-terracotta transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Blurred Background */}
            <div 
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Full Page Menu */}
            <div className="absolute inset-0 bg-tigmi-dark/95 flex flex-col items-center justify-center">
              {/* Close Button */}
              <button
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-6 right-6 text-white hover:text-tigmi-gold transition-colors"
                aria-label="Close menu"
              >
                <X size={32} />
              </button>

              {/* Menu Items */}
              <div className="space-y-8">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={navLinkMobileClassName}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
