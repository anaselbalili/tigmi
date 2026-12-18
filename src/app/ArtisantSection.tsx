'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Cormorant_Garamond } from 'next/font/google'
import { ArrowRight, ArrowUpRight, Play, X } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FadeUp, ImageReveal } from '@/components/Reveal'

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
})

export function ArtisantSection() {
  const modalVideoRef = useRef<HTMLVideoElement>(null)
  const bannerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: bannerRef, offset: ['start end', 'end start'] })
  const bannerY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleOpenModal = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause()
      modalVideoRef.current.currentTime = 0
    }
    setIsModalOpen(false)
  }

  useEffect(() => {
    if (!isModalOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleCloseModal()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isModalOpen])

  useEffect(() => {
    if (!isModalOpen || !modalVideoRef.current) return
    void modalVideoRef.current.play()
  }, [isModalOpen])

  return (
    <section id="artisant" className="bg-transparent py-16 md:py-20">
      <div className="relative mx-auto max-w-[100rem] px-3 pb-0 sm:px-4 md:pb-24 lg:px-4">
        <div className="relative overflow-visible">
          <ImageReveal>
          <div ref={bannerRef} className="relative aspect-[16/10] overflow-hidden rounded-[22px] sm:aspect-[1536/550]">
            <motion.div className="absolute inset-x-0 -inset-y-[8%]" style={{ y: bannerY }}>
              <Image
                src="/maskvideo.webp"
                alt="Artisan maroquinier au travail dans son atelier"
                fill
                className="object-cover"
                sizes="100vw"
              />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 rounded-[22px] bg-black/15" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              aria-label="Lire la video"
              onClick={handleOpenModal}
              className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-[2px] transition duration-300 hover:scale-110 hover:bg-black/65 md:h-20 md:w-20"
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-white/25 [animation-duration:2.4s] motion-reduce:hidden" aria-hidden />
              <Play size={32} className="relative ml-1 md:size-9" fill="currentColor" />
            </button>
          </div>
          </ImageReveal>

          <FadeUp delay={0.1}>
          <div className="relative -mt-2 ml-0 max-w-[760px] rounded-[22px] border-2 border-[#8B4A2A] bg-[#FAF8F5] p-6 shadow-[0_8px_24px_rgba(88,41,19,0.12)] md:absolute md:bottom-[-220px] md:left-0 md:mt-0 md:w-[55%] md:max-w-none md:p-8">
            <div className="flex items-start justify-between gap-4">
              <h3
                className={`${cormorant.className} text-3xl font-bold leading-tight text-[#582913] md:text-5xl`}
              >
                Rencontre entre
                <br />
                l&apos;artisanat et l&apos;élégance
              </h3>
              <span className="mt-1 inline-flex h-18 w-18 shrink-0 items-center justify-center rounded-full bg-[#8B4A2A] text-white">
                <ArrowUpRight size={42} strokeWidth={2.75} />
              </span>
            </div>
            <p className="mt-4 max-w-[750px] font-inter text-base font-medium leading-relaxed text-[#2D211D] md:text-xl">
              L&apos;alliance parfaite entre l&apos;artisanat ancestral et l&apos;élégance
              contemporaine. Nous façonnons des matières nobles pour créer des pièces
              uniques au design épuré.
            </p>
            <button
              type="button"
              className="mt-5 inline-flex items-center justify-center gap-2 self-center font-inter text-2xl font-medium leading-none text-[#582913] hover:text-[#8B4A2A]"
            >
              <span>Voir plus</span>
              <ArrowRight size={25} className="relative top-px" />
            </button>
          </div>
          </FadeUp>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-8"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
        >
          <div
            className="relative w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleCloseModal}
              className="absolute -right-2 -top-12 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#582913] shadow-md transition hover:bg-[#FAF8F5]"
              aria-label="Fermer la video"
            >
              <X size={20} />
            </button>
            <video
              ref={modalVideoRef}
              className="h-auto w-full rounded-2xl bg-black"
              controls
              playsInline
              poster="/maskvideo.webp"
              preload="metadata"
            >
              <source src="/v1F.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </section>
  )
}
