'use client'

/**
 * HeroSection Component
 * Full-width hero with headline, subtitle, CTA buttons, and decorative pattern
 */

import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { FadeUp, FadeUpHero } from '@/components/Reveal'

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  // Gentle parallax: the arch photo drifts slower than the page and the badge turns as you scroll.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, 90])

  return (
    <section ref={sectionRef} className="pt-[92px] pb-14 md:pt-[96px] md:pb-16 lg:pt-[100px] lg:pb-20">
      <div className="mx-auto w-full max-w-[100rem] px-3 sm:px-4 lg:px-4">
        {/* Mobile: stacked; md+: text flush left, image flush right — space only between columns */}
        <div className="flex w-full flex-col gap-10 md:flex-row md:items-center md:justify-between md:gap-14 lg:gap-20">
          {/* Left — aligned to start */}
          <div className="min-w-0 flex-1 space-y-6 lg:max-w-4xl">
            <FadeUpHero delay={0}>
              <h4
                className="text-[24px] text-[#A21F2A]"
                style={{
                  fontFamily:
                    'var(--font-cormorant-garamond), ui-serif, Georgia, serif',
                }}
              >
                ARTISANAT & ÉLÉGANCE
              </h4>
            </FadeUpHero>
            <FadeUpHero delay={0.07}>
              <h1 className="font-playfair text-[clamp(1.875rem,7.5vw,86px)] md:text-[clamp(2.5rem,5.6vw,86px)] font-bold leading-[1.08] text-[#944C22]">
                Là où tradition rencontre
                <span className="text-[#582913]"> modernité</span>
              </h1>
            </FadeUpHero>

            <FadeUpHero delay={0.14}>
              <p className="font-inter max-w-2xl text-[16px] text-tigmi-stone leading-relaxed">
                Découvrez des pièces uniques façonnées par nos maîtres artisans. Du cuivre au zellige, nous
                redéfinissons l&apos;intérieur contemporain avec l&apos;âme du patrimoine marocain.
              </p>
            </FadeUpHero>

            {/* CTA Button */}
            <FadeUpHero delay={0.21} className="pt-4">
              <Link
                href="/boutique"
                className="group inline-flex items-center gap-4 rounded-full bg-[#944C22] py-3 pl-8 pr-3 font-garamond text-lg text-white transition-all hover:shadow-lg hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#944C22] focus-visible:ring-offset-2"
              >
                Découvrez notre collection
                <span className="flex items-center justify-center rounded-full bg-white p-2 transition-transform group-hover:translate-x-0.5">
                  <ArrowRight size={20} color="#944C22" aria-hidden />
                </span>
              </Link>
            </FadeUpHero>
            <FadeUpHero delay={0.28}>
              <a
                href="#experience-tigmi"
                className="flex max-w-[706px] flex-col gap-5 rounded-[20px] border border-[#944C22] bg-white p-4 transition-shadow hover:shadow-lg sm:flex-row sm:items-center sm:p-6 md:flex-col md:items-stretch lg:flex-row lg:items-center"
              >
                <div className="relative h-[153px] w-full shrink-0 overflow-hidden rounded-[14px] sm:w-[240px] md:w-full lg:w-[220px] xl:w-[290px]">
                  <Image
                    src="/homereview.webp"
                    fill
                    sizes="(min-width: 1280px) 290px, (min-width: 1024px) 220px, (min-width: 768px) 40vw, 90vw"
                    alt="Poufs en cuir marocains alignés dans une ruelle"
                    priority
                    className="object-cover"
                  />
                </div>

                <div className="flex-1">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex items-center">
                      <Image src="/avatar.webp" width={44} height={44} alt="" className="z-[3] h-11 w-11 rounded-full border-2 border-white object-cover" />
                      <Image src="/avatar2.webp" width={44} height={44} alt="" className="z-[2] -ml-2.5 h-11 w-11 rounded-full border-2 border-white object-cover" />
                      <Image src="/avatar3.webp" width={44} height={44} alt="" className="z-[1] -ml-2.5 h-11 w-11 rounded-full border-2 border-white object-cover" />
                    </div>
                    <Image src="/plusreview.svg" width={43} height={43} alt="" aria-hidden />
                  </div>
                  <p className="mb-1.5 font-playfair text-2xl font-bold text-[#8B4A2A]">Nos clients satisfaits</p>
                  <div className="flex items-center gap-1.5">
                    <span className="text-lg text-amber-400" aria-hidden>★</span>
                    <span className="text-base font-semibold text-[#484646]">4,5 (12K+ avis)</span>
                  </div>
                </div>
              </a>
            </FadeUpHero>
          </div>

          {/* Right — ~423×623 per design; photo arch-clipped, flush to inner right edge; small inset top/bottom/left */}
          <FadeUpHero delay={0.12} className="relative hidden h-[460px] w-[300px] shrink-0 overflow-visible md:block lg:h-[540px] lg:w-[360px] xl:h-[622px] xl:w-[423px]">
            <div className="relative h-full w-full overflow-hidden rounded-t-[900px] rounded-b-3xl border border-[#944C22]">
              <div className="absolute bottom-3 left-4 right-0 top-3 z-0">
                <div className="relative h-full w-full min-h-0 overflow-hidden rounded-t-[999px] rounded-b-3xl">
                  <motion.div className="absolute inset-0 scale-[1.15]" style={{ y: photoY }}>
                  <Image
                    src="/home2.webp"
                    alt="Poufs et artisanat marocain"
                    fill
                    sizes="(min-width: 1280px) 423px, 360px"
                    className="object-cover object-bottom-right"
                    priority
                  />
                  </motion.div>
                </div>
              </div>
            </div>
            <motion.div
              aria-hidden
              style={{ rotate: badgeRotate }}
              className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
            >
            <Image
              src="/homeicon.svg"
              alt=""
              width={182}
              height={182}
              className="h-[110px] w-[110px] select-none lg:h-[140px] lg:w-[140px] xl:h-[181.73px] xl:w-[181.73px]"
            />
            </motion.div>
          </FadeUpHero>
        </div>
      </div>
      <FadeUp className="mt-10 flex items-center justify-center bg-[#944C22] px-4 py-6 sm:py-8">
        <div className="flex flex-col items-center justify-center gap-3 text-center font-playfair text-lg font-bold text-white sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-2 sm:text-xl lg:text-2xl">
          <span>Créations artisanales élégantes</span>
          <Image src="/Union.svg" width={24} height={24} alt="" aria-hidden className="hidden sm:block" />
          <span>Créations faites main</span>
          <Image src="/Union.svg" width={24} height={24} alt="" aria-hidden className="hidden sm:block" />
          <span>Chefs-d&apos;oeuvre créatifs</span>
        </div>
      </FadeUp>
    </section>
  )
}
