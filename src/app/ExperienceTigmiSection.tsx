'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FadeUp } from '@/components/Reveal'
import { TESTIMONIALS, type Testimonial } from '@/lib/testimonials'

const ROTATE_MS = 6000
const ease = [0.22, 1, 0.36, 1] as const

/** Design frame (px). Positions below come from the Figma file, converted to % of it. */
const FRAME_W = 1920
const FRAME_H = 780
const x = (px: number) => (px / FRAME_W) * 100
const y = (px: number) => (px / FRAME_H) * 100

/** Avatar slots, listed clockwise from the centre so rotating moves each avatar one slot around. */
const SLOTS = [
  { left: x(878), top: y(150), size: x(184) }, // centre (active)
  { left: x(1146), top: y(262), size: x(143) }, // right, upper
  { left: x(1295), top: y(420), size: x(143) }, // right, lower
  { left: x(482), top: y(420), size: x(143) }, // left, lower
  { left: x(651), top: y(262), size: x(143) }, // left, upper
]

/** Decorative pieces around the stage (some overflow the edges and get clipped). */
const DECOR = [
  { src: '/experience/deco-besace.webp', left: x(189), top: y(-73), width: x(258), ratio: 258 / 246.7 },
  { src: '/experience/deco-gueridon.webp', left: x(1503), top: y(-90), width: x(244), ratio: 244 / 268.7 },
  { src: '/experience/deco-tabouret.webp', left: x(113), top: y(555), width: x(269), ratio: 268.7 / 296.7 },
  { src: '/experience/deco-lanterne.webp', left: x(1629), top: y(593), width: x(161), ratio: 160.7 / 265.3 },
]

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center justify-center gap-2" aria-label={`Note : ${rating} sur 5`}>
      <div className="flex gap-1" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => {
          const fill = Math.max(0, Math.min(1, rating - i))
          return (
            <span key={i} className="relative inline-block h-5 w-5">
              <StarIcon className="absolute inset-0 text-[#EEB727]/25" />
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <StarIcon className="h-5 w-5 text-[#EEB727]" />
              </span>
            </span>
          )
        })}
      </div>
      <span className="font-inter text-sm font-semibold text-[#242424]">{rating.toLocaleString('fr-FR')}</span>
    </div>
  )
}

function StarIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L1.3 7.8l6.1-.7L10 1.5z" />
    </svg>
  )
}

function Review({ item }: { item: Testimonial }) {
  return (
    <motion.figure
      key={item.name}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease }}
      className="text-center"
    >
      <figcaption>
        <p className="font-inter text-base font-semibold text-[#242424]">{item.name}</p>
        <p className="mt-0.5 font-inter text-xs text-[#668C8A]">({item.city})</p>
      </figcaption>
      <blockquote className="mt-4 font-inter text-sm leading-relaxed text-[#242424]/85 md:text-[15px]">
        «&nbsp;{item.text}&nbsp;»
      </blockquote>
      <div className="mt-4">
        <Stars rating={item.rating} />
      </div>
    </motion.figure>
  )
}

/** Moroccan arch peeking from the bottom edge (shape taken from the design). */
function Arch({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="872 609 176 86" className={className} style={style} aria-hidden>
      <path
        d="M1047.63 704.696C1047.63 687.478 1037.98 680.921 1029.1 678.533C1022.67 676.804 1018.18 670.327 1018.18 662.979V656.554C1018.18 647.896 1011.86 640.876 1004.05 640.876H991.941C990.287 640.876 989.314 639.426 989.554 637.611C990.932 627.205 964.705 609.363 960.385 609.363C954.364 609.363 930.111 627.257 931.463 637.658C931.696 639.442 930.697 640.876 929.072 640.876H920.49C910.758 640.876 902.864 649.635 902.864 660.452V662.815C902.864 670.301 898.2 676.774 891.626 678.456C882.551 680.774 872.367 687.322 872.367 705.021V845.512H1047.63V704.696Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function ExperienceTigmiSection() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const count = TESTIMONIALS.length
  const current = TESTIMONIALS[active]

  const next = useCallback(() => setActive((a) => (a + 1) % count), [count])

  // Restarts whenever the active review changes, so a manual pick gets the full delay.
  useEffect(() => {
    if (paused || reduceMotion) return
    const id = window.setTimeout(next, ROTATE_MS)
    return () => window.clearTimeout(id)
  }, [active, paused, reduceMotion, next])

  const slotOf = (index: number) => (index - active + count) % count

  return (
    <section
      id="experience-tigmi"
      aria-labelledby="experience-title"
      className="py-10 md:py-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <FadeUp>
        <div className="relative mx-auto w-full max-w-[120rem] overflow-hidden border-y border-[#944C22]/50 bg-[#FAF8F5]/65">
          <h2
            id="experience-title"
            className="relative z-10 pt-10 text-center font-inter text-3xl font-medium text-[#242424] md:text-[40px] xl:absolute xl:inset-x-0 xl:top-[6%] xl:pt-0"
          >
            L&apos;Expérience <span className="ml-1 font-prata font-normal">TIGMI</span>
          </h2>

          {/* Desktop stage: avatars orbit around the active testimonial. */}
          <div className="relative hidden aspect-[1920/780] xl:block">
            {DECOR.map((d) => (
              <div
                key={d.src}
                className="pointer-events-none absolute"
                style={{ left: `${d.left}%`, top: `${d.top}%`, width: `${d.width}%`, aspectRatio: d.ratio }}
              >
                <Image src={d.src} alt="" fill sizes="260px" className="object-contain mix-blend-multiply" />
              </div>
            ))}

            {TESTIMONIALS.map((t, i) => {
              const slot = SLOTS[slotOf(i)]
              const isActive = i === active
              return (
                <motion.button
                  key={t.name}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Voir l'avis de ${t.name}`}
                  aria-pressed={isActive}
                  initial={false}
                  animate={{ left: `${slot.left}%`, top: `${slot.top}%`, width: `${slot.size}%` }}
                  transition={{ duration: reduceMotion ? 0 : 0.7, ease }}
                  className={`absolute aspect-square overflow-hidden rounded-full border-[3px] border-[#FAF8F5] shadow-md transition-[filter,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#944C22] ${
                    isActive ? 'z-20 shadow-xl' : 'z-10 grayscale-[35%] hover:grayscale-0 hover:shadow-lg'
                  }`}
                >
                  <Image src={t.avatar} alt="" fill sizes="190px" className="object-cover" />
                </motion.button>
              )
            })}

            <div
              className="absolute left-1/2 w-[30%] min-w-[380px] max-w-[560px] -translate-x-1/2"
              style={{ top: `${y(368)}%` }}
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <Review key={current.name} item={current} />
              </AnimatePresence>
            </div>

            <Arch
              className="absolute w-[9.17%] text-[#944C22]/55"
              style={{ left: `${x(872)}%`, top: `${y(FRAME_H - 86)}%` }}
            />
          </div>

          {/* Mobile / tablet: stacked card + avatar picker. */}
          <div className="relative px-5 pb-16 pt-8 xl:hidden">
            <div className="mx-auto max-w-md">
              <div className="relative mx-auto h-36 w-36 overflow-hidden rounded-full border-[3px] border-[#FAF8F5] shadow-xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.avatar}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease }}
                  >
                    <Image src={current.avatar} alt="" fill sizes="144px" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-6 min-h-[200px]" aria-live="polite">
                <AnimatePresence mode="wait">
                  <Review key={current.name} item={current} />
                </AnimatePresence>
              </div>
              <div className="mt-4 flex justify-center gap-3">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Voir l'avis de ${t.name}`}
                    aria-pressed={i === active}
                    className={`relative h-12 w-12 overflow-hidden rounded-full border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#944C22] focus-visible:ring-offset-2 ${
                      i === active ? 'scale-110 border-[#944C22]' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image src={t.avatar} alt="" fill sizes="48px" className="object-cover" />
                  </button>
                ))}
              </div>
            </div>
            <Arch className="absolute bottom-0 left-1/2 w-24 -translate-x-1/2 text-[#944C22]/55" />
          </div>
        </div>
      </FadeUp>
    </section>
  )
}
