'use client'

import Image from 'next/image'
import { Play } from 'lucide-react'
import { motion } from 'framer-motion'
import { FadeUp, Stagger, staggerItem } from '@/components/Reveal'

const IG_URL = 'https://instagram.com/TIGMI_space'

/** Fixed side tiles 323px wide; stack column grows to fill row (aligns with section width). */
const IG_FIXED_TILE_SIZES = '(min-width: 1280px) 323px, (min-width: 640px) 50vw, 100vw'
const IG_STACK_IMAGE_SIZES = '(min-width: 1280px) min(50vw, 900px), (min-width: 640px) 50vw, 100vw'

const igFixedTileClass =
  'sm:h-[420px] xl:h-[596px] xl:w-[323px] xl:min-h-0 xl:shrink-0'

const igStackColumnClass =
  'w-full sm:h-[420px] xl:h-[596px] xl:min-h-0 xl:min-w-0 xl:flex-1'

export function InstagramSection() {
  return (
    <section id="instagram" className="bg-transparent py-20 md:py-24">
      <div className="mx-auto max-w-[100rem] px-3 sm:px-4 lg:px-4">
        {/* One motion wrapper so flex/grid children stay direct descendants (layout intact). */}
        <div className="flex flex-col gap-6">
          <FadeUp className="grid grid-cols-1 items-center gap-4 md:grid-cols-3">
            <div className="flex items-center gap-3">
              <Image src="/igavatar.svg" alt="TIGMI" width={80} height={80} className="rounded-full" />
              <div>
                <p className="font-inter text-xl font-semibold text-[#2D211D]">@TIGMI_space</p>
                <p className="font-inter text-sm text-[#6A5448]">En direct de l&apos;atelier · Rabat, Maroc</p>
              </div>
            </div>
            <a
              href={IG_URL}
              target="_blank"
              rel="noreferrer"
              className="justify-self-start rounded-full bg-black px-6 py-2 font-inter text-base font-medium text-white hover:opacity-90 md:justify-self-center"
            >
              S&apos;abonner
            </a>
            <div className="hidden md:block" />
          </FadeUp>

          {/* 1 col on phones, 2×2 grid on tablets, xl+: three fixed 323×596 tiles + a flexible stack */}
          <Stagger gap={0.1} className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:flex xl:flex-row xl:flex-nowrap">
            <motion.a
              variants={staggerItem}
              href={IG_URL}
              target="_blank"
              rel="noreferrer"
              className={`group relative min-h-60 overflow-hidden rounded-2xl outline-none ring-offset-2 ring-offset-[#FAF8F5] focus-visible:ring-2 focus-visible:ring-[#2D211D]/40 ${igFixedTileClass}`}
            >
              <Image
                src="/igreel.webp"
                alt="Reel Instagram TIGMI"
                fill
                className="object-cover blur-0 transition duration-500 group-hover:blur-[2.2px] group-hover:scale-[1.03] group-focus-within:blur-[2.2px] group-focus-within:scale-[1.03]"
                sizes={IG_FIXED_TILE_SIZES}
              />
              <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/45 group-focus-within:bg-black/45" />
              <div className="absolute right-3 top-3 rounded-full bg-black/45 p-2 text-white opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                <Play size={16} fill="currentColor" />
              </div>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                <p className="font-inter text-xs tracking-wide text-[#ce733e] sm:text-sm">Instagram Reel</p>
                <p className="font-cormorant-force mt-1.5 max-w-[14ch] text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Regarder le Reel
                </p>
              </div>
            </motion.a>

            <motion.div variants={staggerItem} className={`flex min-h-70 flex-col gap-4 ${igStackColumnClass}`}>
              <article className="relative min-h-40 flex-1 overflow-hidden rounded-2xl sm:min-h-0">
                <Image
                  src="/igimage.webp"
                  alt="Publication Instagram TIGMI"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                  sizes={IG_STACK_IMAGE_SIZES}
                />
              </article>
              <article className="relative min-h-40 flex-1 overflow-hidden rounded-2xl sm:min-h-0">
                <Image
                  src="/website.png"
                  alt="Publication Instagram : le site TIGMI"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                  sizes={IG_STACK_IMAGE_SIZES}
                />
              </article>
            </motion.div>

            <motion.article variants={staggerItem} className={`group relative min-h-70 overflow-hidden rounded-2xl ${igFixedTileClass}`}>
              <Image
                src="/prodig.webp"
                alt="Publication Instagram : produits TIGMI"
                fill
                className="object-cover"
                sizes={IG_FIXED_TILE_SIZES}
              />
            </motion.article>

            <motion.a
              variants={staggerItem}
              href={IG_URL}
              target="_blank"
              rel="noreferrer"
              className={`group relative min-h-70 block overflow-hidden rounded-2xl outline-none ring-offset-2 ring-offset-[#FAF8F5] focus-visible:ring-2 focus-visible:ring-[#2D211D]/40 ${igFixedTileClass}`}
            >
              <Image
                src="/home2.webp"
                alt="Publication Instagram : poufs artisanaux"
                fill
                className="object-cover blur-0 transition duration-500 group-hover:blur-[2.2px] group-hover:scale-[1.03] group-focus-within:blur-[2.2px] group-focus-within:scale-[1.03]"
                sizes={IG_FIXED_TILE_SIZES}
              />
              <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/45 group-focus-within:bg-black/45" />
              <div className="absolute right-3 top-3 rounded-full bg-black/45 p-2 text-white opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                <Play size={16} fill="currentColor" />
              </div>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                <p className="font-inter text-xs tracking-wide text-[#ce733e] sm:text-sm">Instagram Reel</p>
                <p className="font-cormorant-force mt-1.5 max-w-[14ch] text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Regarder le Reel
                </p>
              </div>
            </motion.a>
          </Stagger>
        </div>
      </div>
    </section>
  )
}
