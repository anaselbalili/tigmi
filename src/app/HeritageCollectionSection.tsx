import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ProductArchCard } from '@/components/ProductArchCard'
import { FadeUp } from '@/components/Reveal'
import { getProduct, HERITAGE_IDS } from '@/lib/products'

const HERITAGE = HERITAGE_IDS.map((id) => getProduct(id)).filter((p) => p !== undefined)

export function HeritageCollectionSection() {
  return (
    <section id="heritage-collection" className="bg-transparent py-20 md:py-28">
      <div className="mx-auto max-w-[100rem] px-4 lg:px-6">
        <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
          <FadeUp>
            <h2 className="font-cormorant-force text-3xl font-semibold text-black md:text-5xl">
              L&apos;Art de Vivre Signé TIGMI
            </h2>
            <p className="mt-2 font-inter text-xl text-[#944C22] md:text-2xl">Collection Exclusive Héritage</p>
          </FadeUp>
          <FadeUp delay={0.06}>
            <Link
              href="/boutique"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#944C22] px-5 py-2 font-inter text-lg font-medium text-[#944C22] transition-colors hover:bg-[#944C22] hover:text-white"
            >
              Voir tous les produits <ArrowRight size={18} aria-hidden />
            </Link>
          </FadeUp>
        </div>

        <ul className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {HERITAGE.map((product, index) => (
            <li key={product.id} className="flex w-full justify-center">
              <FadeUp delay={index * 0.06} className="flex w-full justify-center">
                <ProductArchCard product={product} />
              </FadeUp>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
