'use client'

import { motion, type HTMLMotionProps } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

type DivProps = Omit<
  HTMLMotionProps<'div'>,
  'initial' | 'whileInView' | 'viewport' | 'animate' | 'transition'
>

/** Scroll-triggered fade + translate up (sections below the fold). */
export function FadeUp({
  children,
  className,
  delay = 0,
  ...props
}: DivProps & { delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-44px 0px -100px 0px' }}
      transition={{ duration: 0.52, delay, ease }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * Hero / above-the-fold: CSS entrance that runs from the first paint, so the main content is
 * never held back waiting for JavaScript (keeps Largest Contentful Paint fast).
 */
export function FadeUpHero({
  children,
  className = '',
  delay = 0,
}: {
  children?: React.ReactNode
  className?: string
  delay?: number
}) {
  return (
    <div className={`animate-enter ${className}`} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  )
}

/** Slight scale + fade for imagery / cards. */
export function ScaleFade({
  children,
  className,
  delay = 0,
  ...props
}: DivProps & { delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-40px 0px -80px 0px' }}
      transition={{ duration: 0.5, delay, ease }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
