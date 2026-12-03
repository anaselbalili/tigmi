'use client'

/**
 * HeroSection Component
 * Full-width hero with headline, subtitle, CTA buttons, and decorative pattern
 */

import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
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
              <Link
                href="/product-pages"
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
                className="flex max-w-[706px] flex-col gap-5 rounded-[20px] border border-[#944C22] bg-white p-4 transition-shadow hover:shadow-lg sm:flex-row sm:items-center sm:p-6"
              >
                <div className="relative h-[153px] w-full shrink-0 overflow-hidden rounded-[14px] sm:w-[290px]">
                  <Image
                    src="/homereview.webp"
                    fill
                    sizes="(min-width: 640px) 290px, 90vw"
                    alt="Poufs en cuir marocains alignés dans une ruelle"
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
          <FadeUpHero delay={0.12} className="relative hidden h-[622px] w-[423px] shrink-0 overflow-visible md:block">
            <div className="relative h-full w-full overflow-hidden rounded-t-[900px] rounded-b-3xl border border-[#944C22]">
              <div className="absolute bottom-3 left-4 right-0 top-3 z-0">
                <div className="relative h-full w-full min-h-0 overflow-hidden rounded-t-[999px] rounded-b-3xl">
                  <Image
                    src="/home2.webp"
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
      <FadeUp className="mt-10 flex items-center justify-center bg-[#944C22] px-4 py-6 sm:py-8">
        <div className="flex flex-col items-center justify-center gap-3 text-center font-playfair text-lg font-bold text-white sm:flex-row sm:flex-wrap sm:gap-10 sm:text-2xl">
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
