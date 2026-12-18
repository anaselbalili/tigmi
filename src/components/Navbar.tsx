'use client'

import { useCallback, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Heart, Menu, ShoppingCart, X } from 'lucide-react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { useDialog } from './useDialog'
import { useCartStore } from '@/lib/cartStore'

const NAV_LINKS = [
  { label: 'Boutique', href: '/boutique' },
  { label: 'Favoris', href: '/favoris' },
  // Absolute so it also works from other pages.
  { label: 'Notre histoire', href: '/#our-story' },
  { label: 'Contact', href: '/contact' },
]

function Badge({ count, className }: { count: number; className: string }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="absolute right-0 top-0"
          aria-hidden
        >
          {/* A new key on every change replays the "bump", so adding an item is felt in the header. */}
          <motion.span
            key={count}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className={`flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 font-inter text-[10px] font-bold leading-none text-white ${className}`}
          >
            {count > 99 ? '99+' : count}
          </motion.span>
        </motion.span>
      )}
    </AnimatePresence>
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

  const menuRef = useRef<HTMLDivElement>(null)
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])
  useDialog(isMenuOpen, closeMenu, menuRef)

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

          <div className="flex items-center gap-1 sm:gap-4">
            <Link
              href="/favoris"
              className="relative rounded-full p-2 text-black transition-colors hover:text-[#944C22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
              aria-label={`Favoris (${favoriteCount})`}
            >
              <Heart size={24} strokeWidth={2} />
              <Badge count={favoriteCount} className="bg-[#944C22]" />
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              className="relative rounded-full p-2 transition-transform active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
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
              className="-mr-2 rounded-full p-2 text-tigmi-dark transition-colors hover:text-tigmi-terracotta md:hidden"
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

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              ref={menuRef}
              key="menu"
              className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-tigmi-dark/[0.97] backdrop-blur-sm md:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              transition={{ duration: 0.3 }}
            >
              <button
                type="button"
                onClick={closeMenu}
                className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] rounded-full p-2 text-white transition-colors hover:text-tigmi-gold"
                aria-label="Fermer le menu"
              >
                <X size={30} />
              </button>
              <motion.ul
                className="space-y-3"
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } } }}
              >
                {[{ label: 'Accueil', href: '/' }, ...NAV_LINKS].map((link) => (
                  <motion.li
                    key={link.label}
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={link.href === pathname ? 'page' : undefined}
                      className={`block px-6 py-3 text-center font-prata text-2xl transition-colors hover:text-tigmi-gold ${
                        link.href === pathname ? 'text-tigmi-gold' : 'text-white'
                      }`}
                    >
                      {link.label}
                      {link.href === '/favoris' && favoriteCount > 0 ? ` (${favoriteCount})` : ''}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
