/**
 * À propos — brand story (three columns: feature cards, arch image, copy + CTA)
 */

import React from 'react'
import Image from 'next/image'
import { ArrowRight, Fingerprint, Gem, Sparkles } from 'lucide-react'

const featureCards = [
  {
    icon: Gem,
    title: 'Handmade Planning',
    text: 'Sélection rigoureuse de matériaux nobles comme le bois, le cuir et le zellige',
  },
  {
    icon: Fingerprint,
    title: 'Savoir-faire Ancestral',
    text: 'Pièces façonnées à la main par nos maîtres artisans selon des techniques traditionnelles',
  },
  {
    icon: Sparkles,
    title: 'Pièces Uniques',
    text: 'Créations exclusives et élégantes, conçues pour sublimer vos espaces contemporains.',
  },
]

export function AboutSection() {
  return (
    <section
      id="our-story"
      className="border-t border-tigmi-border/30 bg-transparent py-16 md:py-24"
    >
      <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-6">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center md:mb-16">
          <Image
            src="/arclogo.svg"
            alt=""
            width={274}
            height={137}
            className="mb-2 h-auto w-[min(274px,85vw)] object-contain"
            aria-hidden
          />
          <h2 className="font-playfair text-3xl font-bold text-[#944C22] md:text-4xl">
            À propos
          </h2>
          <p className="font-inter mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#3d3d3d] md:text-lg">
            <span className="font-semibold text-tigmi-dark">TIGMI</span>{' '}
            <span className="text-tigmi-dark/90">
              (maison en Amazigh) réinvente l&apos;artisanat marocain en créant des
              objets épurés en bois, cuir et zellige, alliant tradition ancestrale et
              design moderne pour sublimer vos espaces
            </span>
          </p>
        </div>

        {/* Three columns */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Left — cards */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            {featureCards.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex gap-4 rounded-[15px] border border-tigmi-border bg-[#FBF7F0]/90 p-4 shadow-sm md:p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2C1810] text-white">
                  <Icon size={22} strokeWidth={1.75} />
                </div>
                <div className="min-w-0 text-left">
                  <h3 className="font-playfair text-lg font-bold text-[#582913] md:text-xl">
                    {title}
                  </h3>
                  <p className="font-inter mt-1 text-sm leading-relaxed text-[#484646]">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Center — arch image */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative h-[min(520px,65vh)] w-full max-w-[380px] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-[#944C22]/40 bg-tigmi-sand">
              <Image
                src="/home2.svg"
                alt="Artisanat TIGMI — intérieur et pièces d&apos;exception"
                fill
                sizes="(min-width:1024px) 380px, 90vw"
                className="object-cover object-center"
                priority={false}
              />
            </div>
          </div>

          {/* Right — copy + CTA */}
          <div className="flex flex-col justify-center lg:col-span-4">
            <h3 className="font-playfair text-2xl font-bold leading-tight text-[#582913] md:text-3xl lg:text-[clamp(1.5rem,2vw,2rem)]">
              L&apos;Essence de l&apos;Artisanat &amp; du Design
            </h3>
            <p className="font-inter mt-5 text-base leading-relaxed text-[#484646]">
              Chez TIGMI, nous fusionnons le savoir-faire ancestral avec une esthétique
              épurée pour créer des objets qui apportent une identité unique à votre
              intérieur. Chaque pièce est une célébration de la culture marocaine
              revisitée pour le monde moderne.
            </p>
            <div className="mt-8">
              <button
                type="button"
                className="inline-flex items-center gap-3 rounded-full px-8 py-3 font-garamond text-lg font-semibold text-white transition-opacity hover:opacity-95"
                style={{ backgroundColor: '#9b2226' }}
              >
                Lire Plus
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
                  <ArrowRight size={18} color="#9b2226" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
