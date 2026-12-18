'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

let lenis: Lenis | null = null
let locks = 0

/** Pause page scrolling while a modal or drawer is open (counted, so overlays can stack). */
export function lockScroll() {
  locks += 1
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
  return () => {
    locks = Math.max(0, locks - 1)
    if (locks === 0) {
      lenis?.start()
      document.documentElement.style.overflow = ''
    }
  }
}

/**
 * Eased, inertia-based page scrolling (Lenis). Off for people who ask for reduced motion,
 * and nested scrollers (cart drawer, order form) keep their native scroll.
 */
export function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      wheelMultiplier: 0.95,
      anchors: { offset: -96 }, // keep anchored sections clear of the sticky navbar
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    })
    return () => {
      lenis?.destroy()
      lenis = null
    }
  }, [])

  // A new page starts at the top, without gliding there from the previous position.
  useEffect(() => {
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true, force: true })
  }, [pathname])

  return null
}
