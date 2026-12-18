'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Heart, Menu, ShoppingCart, X } from 'lucide-react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { useCartStore } from '@/lib/cartStore'

const NAV_LINKS = [
  { label: 'Boutique', href: '/boutique' },
  { label: 'Favoris', href: '/favoris' },
  // Absolute so it also works from other pages.
  { label: 'Notre histoire', href: '/#our-story' },
  { label: 'Contact', href: '/contact' },
]

function Badge({ count, className }: { count: number; className: string }) {
  if (count <= 0) return null
  return (
    <span
      className={`absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 font-inter text-[10px] font-bold leading-none text-white ${className}`}
      aria-hidden
    >
      {count > 99 ? '99+' : count}
    </span>
  )
}

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  const totalItems = useCartStore((state) => state.totalItems)
  const favoriteCount = useCartStore((state) => state.favorites.length)
  const isDrawerOpen = useCartStore((state) => state.isDrawerOpen)
  const openDrawer = useCartStore((state) => state.openDrawer)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    if (!isMenuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isMenuOpen])

  const isActive = (href: string) => !href.includes('#') && pathname.startsWith(href)

  return (
    <nav aria-label="Navigation principale" className="sticky top-0 z-30 border-b border-tigmi-border/40 bg-[#F4F2ED] text-tigmi-dark shadow-sm">
      <div className="mx-auto max-w-[100rem] px-3 sm:px-4">
        <div className="flex min-h-18 items-center justify-between gap-4 py-4 sm:py-5">
          <div className="flex items-center gap-12 lg:gap-20">
            <Link href="/" className="flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20">
              <Image src="/logo.svg" alt="TIGMI — accueil" width={74} height={61} priority />
            </Link>

            <ul className="hidden gap-8 md:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={`font-prata text-[16px] decoration-[#944C22]/80 underline-offset-[6px] transition-colors duration-300 hover:text-[#944C22] hover:underline ${
                      isActive(link.href) ? 'text-[#944C22] underline' : 'text-tigmi-stone'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-5 sm:gap-7">
            <Link
              href="/favoris"
              className="relative hidden rounded-md p-1 text-black transition-colors hover:text-[#944C22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20 sm:block"
              aria-label={`Favoris (${favoriteCount})`}
            >
              <Heart size={24} strokeWidth={2} />
              <Badge count={favoriteCount} className="bg-[#944C22]" />
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              className="relative rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
              aria-label={`Panier (${totalItems} article${totalItems > 1 ? 's' : ''})`}
              aria-expanded={isDrawerOpen}
            >
              <ShoppingCart
                size={26}
                strokeWidth={2}
                className={`transition-colors duration-300 ${isDrawerOpen ? 'text-[#944C22]' : 'text-black hover:text-[#944C22]'}`}
              />
              <Badge count={totalItems} className="bg-red-600" />
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="text-tigmi-dark transition-colors hover:text-tigmi-terracotta md:hidden"
              aria-label="Ouvrir le menu"
              aria-expanded={isMenuOpen}
            >
              <Menu size={26} />
            </button>
          </div>
        </div>

        {/* Reading progress: a thin terracotta line that fills as the page scrolls */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left bg-[#944C22]"
          style={{ scaleX: progress }}
        />

        {isMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-tigmi-dark/95 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="absolute right-6 top-6 text-white transition-colors hover:text-tigmi-gold"
                aria-label="Fermer le menu"
              >
                <X size={32} />
              </button>
              <ul className="space-y-6">
                {[{ label: 'Accueil', href: '/' }, ...NAV_LINKS].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="block py-2 text-center font-prata text-xl text-white transition-colors hover:text-tigmi-gold"
                    >
                      {link.label}
                      {link.href === '/favoris' && favoriteCount > 0 ? ` (${favoriteCount})` : ''}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
