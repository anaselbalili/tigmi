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

/**
 * Curtain reveal for large imagery: the frame opens from the middle while the picture settles
 * from a slight zoom. Clip-path animates on the compositor, so it stays smooth on phones.
 */
export function ImageReveal({
  children,
  className,
  delay = 0,
  radius = 22,
  ...props
}: DivProps & { delay?: number; radius?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      variants={{
        hidden: { clipPath: `inset(10% 6% 10% 6% round ${radius}px)`, opacity: 0.4 },
        shown: { clipPath: `inset(0% 0% 0% 0% round ${radius}px)`, opacity: 1 },
      }}
      transition={{ duration: 1, delay, ease }}
      {...props}
    >
      <motion.div
        className="h-full w-full"
        variants={{ hidden: { scale: 1.12 }, shown: { scale: 1 } }}
        transition={{ duration: 1.2, delay, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

/** Container that reveals its <StaggerItem> children one after another when scrolled into view. */
export function Stagger({
  children,
  className,
  gap = 0.08,
  ...props
}: DivProps & { gap?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: gap } } }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export const staggerItem = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  shown: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease } },
}

export function StaggerItem({ children, className, ...props }: DivProps) {
  return (
    <motion.div className={className} variants={staggerItem} {...props}>
      {children}
    </motion.div>
  )
}
