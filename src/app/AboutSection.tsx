/**
 * À propos — brand story (three columns: feature cards, arch image, copy + CTA)
 */

import React from 'react'
import Image from 'next/image'
import { Cormorant_Garamond } from 'next/font/google'
import { ArrowRight } from 'lucide-react'
import { FadeUp, ImageReveal } from '@/components/Reveal'

/** Same face as layout; `className` applies the actual @font-face (more reliable than CSS var alone). */
const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
})

const featureCards = [
  {
    iconSrc: '/prop1.svg',
    title: 'Sélection Raffinée',
    text: 'Sélection rigoureuse de matériaux nobles comme le bois, le cuir et le zellige',
  },
  {
    iconSrc: '/prop2.svg',
    title: 'Savoir-faire Ancestral',
    text: 'Pièces façonnées à la main par nos maîtres artisans selon des techniques traditionnelles',
  },
  {
    iconSrc: '/prop3.svg',
    title: 'Pièces Uniques',
    text: 'Créations exclusives et élégantes, conçues pour sublimer vos espaces contemporains.',
  },
]

export function AboutSection() {
  return (
    <section
      id="our-story"
      className={`${cormorant.className} bg-transparent pt-0 pb-16 md:pb-24`}
    >
      <div className="mx-auto max-w-[100rem] px-3 sm:px-4 lg:px-4">
        {/* Header — title sits inside the arch graphic */}
        <FadeUp className="mb-12 flex flex-col items-center text-center md:mb-16">
          <div className="relative mx-auto w-[min(274px,88vw)] max-w-[274px]">
            <div className="relative aspect-[274/137] w-full">
              <Image
                src="/arclogo.svg"
                alt=""
                fill
                sizes="274px"
                className="object-contain object-center"
                priority={false}
                aria-hidden
              />
              <h2 className="pointer-events-none absolute bottom-[10%] left-1/2 z-10 w-[90%] -translate-x-1/2 text-center text-[clamp(1.35rem,4.5vw,2.25rem)] font-bold leading-none text-[#944C22] md:bottom-[12%]">
                À propos
              </h2>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-black md:mt-10 md:text-lg">
            <span className="font-bold text-[#944C22]  text-lg text-tigmi-dark">TIGMI</span>{' '}
            <span className="text-tigmi-dark/90  text-lg font-bold">
              (maison en Amazigh) réinvente l&apos;artisanat marocain en créant des
              objets épurés en bois, cuir et zellige, alliant tradition ancestrale et
              design moderne pour sublimer vos espaces
            </span>
          </p>
        </FadeUp>

        {/* Three columns */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-2">
          {/* Left — cards */}
          <div className="flex flex-col gap-8 lg:col-span-4">
            {featureCards.map(({ iconSrc, title, text }, index) => (
              <FadeUp key={title} delay={index * 0.07}>
              <div
                className="flex items-center gap-4 rounded-[15px] border border-[#944C22] bg-gradient-to-t from-[#F9EDDC] to-[#FAF8F5] p-4 shadow-sm md:p-5"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#582913] text-white">
                  <Image src={iconSrc} alt="" width={55} height={35} aria-hidden />
                </div>
                <div className="min-w-0 text-left">
                  <h3 className="font-playfair text-lg font-bold text-[#944C22] md:text-xl">
                    {title}
                  </h3>
                  <p className="font-inter mt-1 text-sm leading-relaxed font-bold text-black">
                    {text}
                  </p>
                </div>
              </div>
              </FadeUp>
            ))}
          </div>

          {/* Center — about.svg as authored (377×577), no frame/border */}
          <ImageReveal radius={0} className="flex justify-center lg:col-span-4">
            <Image
              src="/about.webp"
              width={377}
              height={577}
              alt="TIGMI — artisanat et design"
              className="h-auto w-full max-w-[min(377px,100%)]"
              sizes="(min-width:1024px) 377px, 100vw"
              priority={false}
            />
          </ImageReveal>

          {/* Right — copy + CTA */}
          <FadeUp delay={0.12} className="flex flex-col justify-center gap-8 lg:col-span-4">
            <h3 className="font-playfair  font-bold leading-tight text-[#582913] md:text-3xl lg:text-[clamp(1.5rem,2vw,2rem)]">
             <span className='font-bold text-5xl text-[#944C22]'>  L&apos;Essence de l&apos;Artisanat  &amp;</span><span className=' text-5xl font-bold text-[#582913]'> du Design</span>
            </h3>
            <p className="font-inter font-semibold mt-5 text-lg leading-relaxed text-[#020000]">
              Chez TIGMI, nous fusionnons le savoir-faire ancestral avec une esthétique
              épurée pour créer des objets qui apportent une identité unique à votre
              intérieur. Chaque pièce est une célébration de la culture marocaine
              revisitée pour le monde moderne.
            </p>
            <div className="mt-8">
              <button
                type="button"
                className="inline-flex w-full max-w-[200px] items-center justify-between rounded-full px-7 py-2 text-left text-lg font-semibold text-white transition-opacity hover:opacity-95"
                style={{ backgroundColor: '#9b2226' }}
              >
                Lire Plus
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
                  <ArrowRight size={18} color="#9b2226" />
                </span>
              </button>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
