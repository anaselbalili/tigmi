'use client'

/**
 * HeroSection Component
 * Full-width hero with headline, subtitle, CTA buttons, and decorative pattern
 */

import React from 'react'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
export function HeroSection() {
  return (
    <section className="bg-tigmi-dark text-tigmi-sand py-20 md:py-32">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h4
              className="text-[24px] text-[#A21F2A]"
              style={{
                fontFamily:
                  'var(--font-cormorant-garamond), ui-serif, Georgia, serif',
              }}
            >
              A & Élégance
            </h4>
            <h1 className="font-playfair text-[clamp(2rem,10vw,86px)] font-bold leading-[1.08] text-[#944C22] max-w-[22ch] md:max-w-none">
              Là où tradition rencontre{' '}
              <span className="text-[#582913]">modernité</span>
            </h1>

            <p className="font-inter text-[16px] text-tigmi-stone leading-relaxed max-w-lg">
              Découvrez des pièces uniques façonnées par nos maîtres artisans. Du
              cuivre au zellige, nous redéfinissons l&apos;intérieur contemporain
              avec l&apos;âme du patrimoine marocain.
            </p>

            {/* CTA Button */}
            <div className="pt-4">
              <button 
                onClick={() => window.location.hash = '#featured-products'}
                className="inline-flex items-center gap-4 px-8 py-4 rounded-full font-garamond text-lg font-bold text-white transition-all hover:shadow-lg"
                style={{ backgroundColor: '#944C22' }}
              >
                Découvrez notre collection
                <div className="bg-white rounded-full p-2 flex items-center justify-center">
                  <ArrowRight size={20} color="#944C22" />
                </div>
              </button>
            </div>
            <div className="flex items-center gap-5 bg-white border border-gray-200 rounded-[20px] p-4 max-w-[620px]">
  
  {/* Left image */}
  <div className="flex-shrink-0 w-[180px] h-[120px] rounded-[14px] overflow-hidden">
    <Image src="/home.svg" width={180} height={120} alt="Moroccan room" className="w-full h-full object-cover" />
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
      <div className="w-10 h-10 rounded-full bg-[#8B4A2A] flex items-center justify-center">
        <span className="text-white flex justify-center items-center text-3xl font-light">+</span>
      </div>
    </div>

    {/* Title */}
    <p className="font-['Playfair_Display'] text-xl font-bold text-[#8B4A2A] mb-1.5">
      Nos clients satisfaits
    </p>

    {/* Rating */}
    <div className="flex items-center gap-1.5">
      <span className="text-amber-400 text-lg">★</span>
      <span className="text-sm text-gray-500">4,5 (12K+ Review)</span>
    </div>
  </div>

</div>
          </div>

          {/* Right Decorative Pattern — inner clips image; icon sits centered on left border */}
          <div className="relative hidden h-[652px] w-[489px] overflow-visible md:flex md:items-center md:justify-center">
            <div className="relative flex h-full w-full flex-col overflow-hidden rounded-t-[900px] rounded-b-3xl border border-[#944C22]">
              <div className="flex min-h-0 flex-1 flex-col justify-end pl-3 pt-3 pb-3 pr-0 sm:pl-4 sm:pt-4 sm:pb-4 sm:pr-0">
                {/* Arch top; flush to the right border (no gap), inset only from top/bottom/left */}
                <div className="h-auto w-full shrink-0 overflow-hidden rounded-t-[999px] rounded-b-3xl rounded-br-3xl">
                  <Image
                    src="/home2.svg"
                    width={400}
                    height={400}
                    alt="Moroccan Pattern"
                    className="block h-auto w-full object-cover object-bottom-right"
                  />
                </div>
              </div>
            </div>
            <Image
              src="/homeicon.svg"
              alt=""
              width={182}
              height={182}
              className="pointer-events-none absolute left-0 top-[calc(50%+4.5rem)] z-10 h-[181.73px] w-[181.73px] -translate-x-1/2 -translate-y-1/2 select-none"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </section>
  )
}
