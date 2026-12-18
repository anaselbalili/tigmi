import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ProductArchCard } from '@/components/ProductArchCard'
import { FadeUp } from '@/components/Reveal'
import { CATEGORIES, getProductsByCategory, isCategory, PRODUCTS } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Boutique — Nos collections',
  description:
    "Mobilier, décoration, luminaires et maroquinerie façonnés à la main par les artisans TIGMI.",
  alternates: { canonical: '/boutique' },
}

export default async function BoutiquePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { categorie } = await searchParams
  const active = isCategory(categorie) ? categorie : undefined
  const products = getProductsByCategory(active)
  const activeLabel = CATEGORIES.find((c) => c.id === active)?.label

  return (
    <>
      <div className="relative h-[220px] w-full overflow-hidden sm:h-[240px]">
        <Image
          src="/prodpage.webp"
          alt=""
          fill
          className="object-cover object-[center_39%]"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-[#5E321D]/55" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center">
          <h1 className="font-cormorant-force text-5xl font-bold text-white md:text-6xl">Nos Collections</h1>
          <p className="font-inter text-sm text-white/85 md:text-base">
            Des pièces uniques façonnées à la main par nos maîtres artisans
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-[100rem] px-4 pb-20 pt-10 lg:px-6 lg:pt-14">
        <h2 className="text-center font-cormorant-force text-[36px] font-semibold text-[#2D211D] md:text-[52px]">
          L&apos;Art de Vivre Signé TIGMI
        </h2>

        {/* Collections: each arch card filters the grid below. */}
        <nav aria-label="Collections" className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 xl:gap-5">
          {CATEGORIES.map((category, index) => {
            const isActive = category.id === active
            const count = PRODUCTS.filter((p) => p.category === category.id).length
            return (
              <Link
                key={category.id}
                href={isActive ? '/boutique' : `/boutique?categorie=${category.id}`}
                scroll={false}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative block overflow-hidden rounded-t-[160px] rounded-b-[20px] border bg-white/90 p-2.5 shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#944C22] sm:p-4 ${
                  isActive ? 'border-[#9D1A2A] ring-1 ring-[#9D1A2A]' : 'border-[#E6B79C] hover:border-[#944C22]'
                } ${active && !isActive ? 'opacity-60 hover:opacity-100' : ''}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-t-[150px] rounded-b-[8px] xl:aspect-[16/10]">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 640px) 25vw, 50vw"
                    // Visible as soon as the page opens: load now, the first row with high priority.
                    {...(index < 2 ? { priority: true } : { loading: 'eager' as const })}
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2 px-1">
                  <span className="font-cormorant-force text-xl font-semibold text-black xl:text-[26px]">
                    {category.label}
                  </span>
                  <span className="font-inter text-xs text-[#7A5C4A] sm:text-sm">
                    {count} pièce{count > 1 ? 's' : ''}
                  </span>
                </div>
              </Link>
            )
          })}
        </nav>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-b border-[#E6B79C] pb-4">
          <p className="font-inter text-sm text-[#5A4134]" aria-live="polite">
            {activeLabel ? (
              <>
                <span className="font-semibold text-[#2D211D]">{activeLabel}</span> · {products.length} pièce
                {products.length > 1 ? 's' : ''}
              </>
            ) : (
              <>Toutes les pièces · {products.length}</>
            )}
          </p>
          {active && (
            <Link href="/boutique" scroll={false} className="font-inter text-sm font-medium text-[#944C22] hover:underline">
              Voir toutes les collections
            </Link>
          )}
        </div>

        <ul className="mt-8 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product, index) => (
            <li key={product.id} className="flex w-full justify-center">
              <FadeUp delay={(index % 4) * 0.06} className="flex w-full justify-center">
                <ProductArchCard product={product} />
              </FadeUp>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
