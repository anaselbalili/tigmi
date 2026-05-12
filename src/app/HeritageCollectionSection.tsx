'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Heart, HeartOff, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/lib/cartStore'
import { HERITAGE_ITEMS } from '@/lib/heritageProducts'
import { FadeUp } from '@/components/Reveal'

export function HeritageCollectionSection() {
  const favorites = useCartStore((state) => state.favorites)
  const toggleFavorite = useCartStore((state) => state.toggleFavorite)

  return (
    <section id="heritage-collection" className="bg-transparent py-20 md:py-28">
      <div className="mx-auto max-w-[100rem] px-3 sm:px-4 lg:px-4">
        <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-start md:justify-between">
          <FadeUp>
            <div>
              <h2 className="font-cormorant-force text-3xl font-semibold text-black md:text-5xl">
                L&apos;Art de Vivre Signe TIGMI
              </h2>
              <p className="mt-2 font-inter text-xl text-[#944C22] md:text-2xl">
                Collection Exclusive Heritage
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.06}>
            <Link
              href="/product-pages"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#944C22] px-5 py-2 font-inter text-lg font-medium text-[#944C22] hover:bg-[#944C22] hover:text-white"
            >
              Voir Toutes Les Produits <ArrowRight size={18} />
            </Link>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 justify-items-center gap-6 md:grid-cols-2 xl:grid-cols-4">
          {HERITAGE_ITEMS.map((item, index) => {
            const isFavorite = favorites.includes(item.id)
            return (
              <FadeUp key={item.id} delay={index * 0.06}>
              <article
                className="w-full max-w-[348px] overflow-hidden rounded-t-[220px] rounded-b-[22px] border border-[#E6B79C] bg-white/90 shadow-sm"
              >
                <div className="relative px-5 pb-4 pt-6">
                  <div className="relative h-[290px] w-full overflow-hidden rounded-t-[220px] rounded-b-[6px]">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1280px) 24vw, (min-width: 768px) 50vw, 100vw"
                    />
                    <button
                      type="button"
                      onClick={() => toggleFavorite(item.id)}
                      className="absolute bottom-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#582913] shadow-sm"
                      aria-label={`Toggle favorite for ${item.name}`}
                    >
                      {isFavorite ? (
                        <Heart size={16} fill="currentColor" />
                      ) : (
                        <HeartOff size={16} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="px-5 pb-6 text-center">
                  <h3 className="font-cormorant-force text-[30px] font-semibold leading-[0.95] text-black">
                    {item.name}
                  </h3>
                  <p className="mt-2 min-h-[52px] font-inter text-[14px] leading-[1.35] text-[#3E2B22]">
                    {item.description}
                  </p>
                  <div className="mt-4 flex items-center justify-center">
                    <Link
                      href={`/produits/${item.id}`}
                      className="w-[96%] rounded-full bg-[#944C22] px-7 py-2 text-center font-inter text-[20px] font-medium leading-none text-white hover:opacity-90"
                    >
                      {item.buttonLabel}
                    </Link>
                  </div>
                </div>
              </article>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
