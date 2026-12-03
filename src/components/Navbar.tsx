/**
 * Navbar Component
 * Sticky header with logo, navigation links, and cart icon
 */

'use client'

import React, { useState } from 'react'
import { ShoppingCart, UserRound, Menu, X } from 'lucide-react'
import { useCartStore } from '@/lib/cartStore'
import Image from 'next/image'
import Link from 'next/link'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const totalItems = useCartStore((state) => state.totalItems)
  const isDrawerOpen = useCartStore((state) => state.isDrawerOpen)
  const openDrawer = useCartStore((state) => state.openDrawer)

  const navLinks = [
    { label: 'Boutique', href: '/product-pages' },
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
      <div className="max-w-[100rem] mx-auto px-3 sm:px-4 lg:px-4">
        <div className="flex items-center justify-between gap-4 py-4 sm:py-5 min-h-18">
          <div className="flex items-center justify-between gap-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20">
            <Image src="/logo.svg" alt="TIGMI — accueil" width={74} height={61} priority />
          </Link>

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
              type="button"
              onClick={openDrawer}
              className="relative rounded-md p-1 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
              aria-label="Panier"
              aria-expanded={isDrawerOpen}
            >
              <ShoppingCart
                size={26}
                strokeWidth={2}
                className={`transition-colors duration-300 ${
                  isDrawerOpen
                    ? 'text-[#944C22]'
                    : 'text-black hover:text-[#944C22]'
                }`}
              />
              {totalItems > 0 && (
                <span
                  className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-600 px-1 font-inter text-[10px] font-bold leading-none text-white"
                  aria-hidden
                >
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>
            <button
              type="button"
              className="rounded-md p-1 text-black transition-colors duration-300 hover:text-[#944C22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
              aria-label="Connexion"
            >
              <UserRound size={24} strokeWidth={2} />
            </button>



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
