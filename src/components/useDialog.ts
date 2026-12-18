'use client'

import { useEffect, type RefObject } from 'react'
import { lockScroll } from './SmoothScroll'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Shared behaviour for overlays (cart drawer, mobile menu, order form):
 * Esc closes, the page behind does not scroll, Tab stays inside the panel,
 * and focus goes back to the element that opened it.
 */
export function useDialog(open: boolean, onClose: () => void, ref: RefObject<HTMLElement | null>, initialFocus?: string) {
  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const unlock = lockScroll()

    // Wait a frame so the panel is mounted before moving focus into it.
    const raf = requestAnimationFrame(() => {
      const panel = ref.current
      const target = (initialFocus && panel?.querySelector<HTMLElement>(initialFocus)) || panel?.querySelector<HTMLElement>(FOCUSABLE)
      target?.focus({ preventScroll: true })
    })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !ref.current) return
      const items = [...ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null)
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', onKey)
      unlock()
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [open, onClose, ref, initialFocus])
}
