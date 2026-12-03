 'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ShoppingCart } from 'lucide-react'
import { Footer } from '../Footer'
import { useCartStore } from '@/lib/cartStore'
import { HERITAGE_ITEMS } from '@/lib/heritageProducts'

const featuredCollections = [
  {
    key: 'chaise',
    name: "L'Assise Majestueuse",
    desc: 'Tabouret en cuir gravé et bois de noyer noble.',
    image: '/mobiler.webp',
    accent: '#9D1A2A',
  },
  {
    key: 'gueridon',
    name: 'Guéridon Azur',
    desc: 'Table d’appoint en zellige et laiton brossé.',
    image: '/decoration.webp',
    accent: '#D28C64',
  },
  {
    key: 'lanterne',
    name: 'Lanterne Éclat Aura',
    desc: 'Cuivre ciselé pour une ambiance tamisée.',
    image: '/luminaire.webp',
    accent: '#D28C64',
  },
  {
    key: 'besace',
    name: 'Besace Héritage',
    desc: 'Maroquinerie fine en cuir végétal brun profond.',
    image: '/maroquinerie.webp',
    accent: '#D28C64',
  },
]

const collectionProducts: Record<
  string,
  {
    title: string
    price: number
    image: string
    detailId: string
  }[]
> = {
  chaise: [
    { title: "L'Assise Majestueuse", price: 1800, image: '/chaise1.webp', detailId: 'heritage-1' },
    { title: "L'Assise Majestueuse", price: 1800, image: '/chaise2.webp', detailId: 'heritage-1' },
    { title: "L'Assise Majestueuse", price: 1800, image: '/chaise3.webp', detailId: 'heritage-1' },
    { title: "L'Assise Majestueuse", price: 1800, image: '/chaise4.webp', detailId: 'heritage-1' },
  ],
  lanterne: [
    { title: 'Lanterne Éclat Aura', price: 980, image: '/product2.webp', detailId: 'heritage-2' },
    { title: 'Lanterne Éclat Aura', price: 980, image: '/luminaire.webp', detailId: 'heritage-2' },
    { title: 'Lanterne Éclat Aura', price: 980, image: '/product2.webp', detailId: 'heritage-2' },
    { title: 'Lanterne Éclat Aura', price: 980, image: '/luminaire.webp', detailId: 'heritage-2' },
  ],
  besace: [
    { title: 'Besace Héritage', price: 890, image: '/product3.webp', detailId: 'heritage-3' },
    { title: 'Besace Héritage', price: 890, image: '/maroquinerie.webp', detailId: 'heritage-3' },
    { title: 'Besace Héritage', price: 890, image: '/product3.webp', detailId: 'heritage-3' },
    { title: 'Besace Héritage', price: 890, image: '/maroquinerie.webp', detailId: 'heritage-3' },
  ],
  gueridon: [
    { title: 'Guéridon Azur', price: 1290, image: '/product4.webp', detailId: 'heritage-4' },
    { title: 'Guéridon Azur', price: 1290, image: '/decoration.webp', detailId: 'heritage-4' },
    { title: 'Guéridon Azur', price: 1290, image: '/product4.webp', detailId: 'heritage-4' },
    { title: 'Guéridon Azur', price: 1290, image: '/decoration.webp', detailId: 'heritage-4' },
  ],
}

const byId = Object.fromEntries(HERITAGE_ITEMS.map((item) => [item.id, item]))

export default function ProductPages() {
  const [activeCollection, setActiveCollection] = useState('chaise')
  const addItem = useCartStore((state) => state.addItem)

  const activeProducts = collectionProducts[activeCollection] ?? collectionProducts.chaise

  return (
    <>
      <main
        className="bg-transparent"
        style={{
          backgroundColor: '#FAF8F5',
          backgroundImage:
            'linear-gradient(rgba(250, 248, 245, 0.42), rgba(250, 248, 245, 0.42)), url(/pattern.webp)',
          backgroundRepeat: 'repeat',
          backgroundSize: '1000px 550px',
        }}
      >
        <div className="relative h-[300px] w-full overflow-hidden sm:h-[226px]">
          <Image
            src="/prodpage.webp"
            alt="Nos collections"
            fill
            className="object-cover object-[center_39%]"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-[#5E321D]/52" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="font-cormorant-force text-5xl font-bold text-white md:text-6xl">
              Nos Collections
            </h1>
          </div>
        </div>

        <section className="mx-auto max-w-[100rem] bg-transparent px-3 pb-12 pt-6 sm:px-4 lg:px-4 lg:pb-16 lg:pt-8">
          
          <div className="bg-transparent px-0 pb-8 pt-1 sm:px-2 md:px-4">
            <h2 className="text-center font-cormorant-force text-[42px] font-semibold text-[#2D211D] md:text-[52px]">
              L&apos;Art de Vivre Signé TIGMI
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {featuredCollections.map((item) => {
                const isActive = item.key === activeCollection
                return (
                <article
                  key={item.name + item.image}
                  className={`w-full max-w-[348px] overflow-hidden rounded-t-[220px] rounded-b-[22px] border border-[#E6B79C] bg-white/90 shadow-sm transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-60 hover:opacity-90'
                  }`}
                >
                  <div className="relative px-5 pb-4 pt-6">
                    <div className="relative h-[290px] w-full overflow-hidden rounded-t-[220px] rounded-b-[6px]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1280px) 24vw, (min-width: 768px) 50vw, 100vw"
                      />
                    </div>
                  </div>
                  <div className="px-5 pb-6 text-center">
                    <h3 className="font-cormorant-force text-[30px] font-semibold leading-[0.95] text-black">
                      {item.name}
                    </h3>
                    <p className="mt-2 min-h-[52px] font-inter text-[14px] leading-[1.35] text-[#3E2B22]">
                      {item.desc}
                    </p>
                    <div className="mt-4 flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => setActiveCollection(item.key)}
                        className={`w-[96%] rounded-full border px-7 py-2 text-center font-inter text-[16px] font-medium leading-none transition-colors ${
                          isActive
                            ? 'border-[#9D1A2A] bg-[#9D1A2A] text-white hover:opacity-90'
                            : 'border-[#D28C64] text-[#944C22] hover:bg-[#944C22] hover:text-white'
                        }`}
                      >
                        explorer la pièce
                      </button>
                    </div>
                  </div>
                </article>
              )})}
            </div>

            <div className="mt-8 grid grid-cols-1 justify-items-center gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {activeProducts.map((item, index) => {
                const detailProduct = byId[item.detailId]
                return (
                <article
                  key={item.image + index}
                  className="w-full max-w-[348px] overflow-hidden rounded-t-[220px] rounded-b-[22px] border border-[#E6B79C] bg-white/90 shadow-sm"
                >
                  <div className="relative px-5 pb-4 pt-6">
                    <div className="relative h-[290px] w-full overflow-hidden rounded-t-[220px] rounded-b-[6px]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1280px) 24vw, (min-width: 768px) 50vw, 100vw"
                      />
                    </div>
                  </div>
                  <div className="px-5 pb-6">
                    <div className="mt-1 flex items-baseline justify-between">
                      <h3 className="font-cormorant-force text-[24px] font-semibold leading-none text-[#2D211D]">
                        {item.title}
                      </h3>
                      <span className="font-inter text-[24px] font-semibold leading-none text-[#C16C2F]">
                        {item.price} Dh
                      </span>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Link
                        href={`/produits/${item.detailId}`}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D28C64] px-4 py-2 font-inter text-xs font-medium text-[#944C22] transition-colors hover:bg-[#944C22] hover:text-white"
                      >
                        <ShoppingCart size={14} />
                        Acheter maintenant
                      </Link>
                      <button
                        type="button"
                        aria-label="Ajouter au panier"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6B79C] text-[#944C22] hover:bg-[#944C22] hover:text-white"
                        onClick={() => {
                          if (detailProduct) addItem(detailProduct)
                        }}
                      >
                        <ShoppingCart size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              )})}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
