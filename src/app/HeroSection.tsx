'use client'

/**
 * HeroSection Component
 * Full-width hero with headline, subtitle, CTA buttons, and decorative pattern
 */

import React from 'react'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { FadeUp, FadeUpHero } from '@/components/Reveal'

export function HeroSection() {
  return (
    <section className="bg-tigmi-dark text-tigmi-sand pt-[92px] pb-14 md:pt-[96px] md:pb-16 lg:pt-[100px] lg:pb-20">
      <div className="mx-auto w-full max-w-[100rem] px-3 sm:px-4 lg:px-4">
        {/* Mobile: stacked; md+: text flush left, image flush right — space only between columns */}
        <div className="flex w-full flex-col gap-10 md:flex-row md:items-center md:justify-between md:gap-0">
          {/* Left — aligned to start */}
          <div className="min-w-0 space-y-6 md:max-w-2xl lg:max-w-4xl shrink-0">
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
              <h1 className="font-playfair text-[clamp(1.875rem,9vw,86px)] font-bold leading-[1.08] text-[#944C22]">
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
              <button
                onClick={() => (window.location.hash = '#featured-products')}
                className="inline-flex items-center gap-4 rounded-full px-8 py-3 font-garamond text-lg text-white transition-all hover:shadow-lg"
                style={{ backgroundColor: '#944C22' }}
              >
                Découvrez notre collection
                <div className="flex items-center justify-center rounded-full bg-white p-2">
                  <ArrowRight size={20} color="#944C22" />
                </div>
              </button>
            </FadeUpHero>
            <FadeUpHero delay={0.28}>
              <div className="flex max-w-[706px] items-center gap-5 rounded-[20px] border border-[#944C22] bg-white p-6">
  
  {/* Left image */}
  <div className="flex-shrink-0 w-[290px] h-[153px] rounded-[14px] overflow-hidden">
    <Image src="/homereview.svg" width={290} height={153} alt="Moroccan room" className="w-full h-full object-cover" />
  </div>

  {/* Right content */}
  <div className="flex-1">
    {/* Avatar group */}
    <div className="flex items-center gap-2 mb-3">
      <div className="flex items-center">
        <Image src="/avatar.svg" width={44} height={44} alt="" className="w-11 h-11 rounded-full border-2 border-white object-cover z-[3]" />
        <Image src="/avatar2.svg" width={44} height={44} alt="" className="w-11 h-11 rounded-full border-2 border-white object-cover -ml-2.5 z-[2]" />
        <Image src="/avatar3.svg" width={44} height={44} alt="" className="w-11 h-11 rounded-full border-2 border-white object-cover -ml-2.5 z-[1]" />
      </div>
      {/* Plus button */}
      <Image src="/plusreview.svg" width={43} height={43} alt="Plus" />
    </div>

    {/* Title */}
    <p className="font-['Playfair_Display'] text-2xl font-bold text-[#8B4A2A] mb-1.5">
      Nos clients satisfaits
    </p>

    {/* Rating */}
    <div className="flex items-center gap-1.5">
      <span className="text-amber-400 text-lg">★</span>
      <span className="text-base font-semibold text-[#484646]">4,5 (12K+ Review)</span>
    </div>
  </div>

              </div>
            </FadeUpHero>
          </div>

          {/* Right — ~423×623 per design; photo arch-clipped, flush to inner right edge; small inset top/bottom/left */}
          <FadeUpHero delay={0.12} className="relative hidden h-[622px] w-[423px] shrink-0 overflow-visible md:block">
            <div className="relative h-full w-full overflow-hidden rounded-t-[900px] rounded-b-3xl border border-[#944C22]">
              <div className="absolute bottom-3 left-4 right-0 top-3 z-0">
                <div className="relative h-full w-full min-h-0 overflow-hidden rounded-t-[999px] rounded-b-3xl">
                  <Image
                    src="/home2.svg"
                    alt="Poufs et artisanat marocain"
                    fill
                    sizes="423px"
                    className="object-cover object-bottom-right"
                    priority
                  />
                </div>
              </div>
            </div>
            <Image
              src="/homeicon.svg"
              alt=""
              width={182}
              height={182}
              className="pointer-events-none absolute left-3 top-1/2 z-10 h-[181.73px] w-[181.73px] -translate-x-1/2 -translate-y-1/2 select-none"
              aria-hidden
            />
          </FadeUpHero>
        </div>
      </div>
      <FadeUp className="mt-10 flex items-center justify-center bg-[#944C22] px-4 py-8">
        <div className="flex flex-wrap items-center justify-center gap-10 text-center font-playfair text-2xl font-bold text-white">
          <span>Créations artisanales élégantes</span>
          <Image src="/Union.svg" width={24} height={24} alt="" aria-hidden />
          <span>Créations faites main</span>
          <Image src="/Union.svg" width={24} height={24} alt="" aria-hidden />
          <span>Chefs-d&apos;oeuvre créatifs</span>
        </div>
      </FadeUp>
    </section>
  )
}
