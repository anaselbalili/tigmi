'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useMemo, useState } from 'react'
import { useParams } from 'next/navigation'
import { ArrowLeft, Star } from 'lucide-react'
import { HERITAGE_ITEMS } from '@/lib/heritageProducts'
import { OrderModal } from '@/components/OrderModal'

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>()
  const product = useMemo(
    () => HERITAGE_ITEMS.find((item) => item.id === params.id),
    [params.id],
  )

  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState(product?.colorOptions[0]?.name ?? '')
  const [isOrderOpen, setIsOrderOpen] = useState(false)

  if (!product) {
    return (
      <section className="bg-transparent py-24">
        <div className="mx-auto max-w-[100rem] px-3 sm:px-4 lg:px-4 text-center">
          <h1 className="font-cormorant-force text-4xl text-[#582913]">Produit introuvable</h1>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#944C22] px-6 py-2 font-inter text-[#944C22]"
          >
            <ArrowLeft size={18} /> Retour a l&apos;accueil
          </Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="bg-transparent py-16 md:py-24">
        <div className="mx-auto max-w-[100rem] px-3 sm:px-4 lg:px-4">
          <nav className="mb-4 font-inter text-sm text-[#7A5C4A]">
            <Link href="/" className="hover:text-[#944C22]">
              Accueil
            </Link>{' '}
            /{' '}
            <Link href="/#heritage-collection" className="hover:text-[#944C22]">
              Collection Heritage
            </Link>{' '}
            / <span className="text-[#582913]">{product.name}</span>
          </nav>

          <Link
            href="/#heritage-collection"
            className="mb-6 inline-flex items-center gap-2 font-inter text-lg text-[#944C22]"
          >
            <ArrowLeft size={18} /> Retour aux produits
          </Link>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
            <div className="relative h-[420px] overflow-hidden rounded-3xl md:h-[560px]">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            </div>

            <div className="space-y-5">
              <h1 className="font-cormorant-force text-4xl font-semibold leading-[0.95] text-[#582913] md:text-5xl">
                {product.name}
              </h1>
              <p className="font-inter text-base text-[#3E2B22]">{product.description}</p>
              <p className="font-inter text-base text-[#5A4134]">
                Artisan: {product.artisan} - Region: {product.region}
              </p>

              <div className="rounded-xl border border-[#E6B79C] bg-white/80 p-4">
                <h2 className="font-cormorant-force text-2xl text-[#582913]">Fiche technique</h2>
                <div className="mt-3 space-y-2">
                  {product.technicalSheet.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-start justify-between gap-4 border-b border-[#EFD9CB] pb-2"
                    >
                      <span className="font-inter text-sm font-semibold text-[#5A4134]">
                        {spec.label}
                      </span>
                      <span className="text-right font-inter text-sm text-[#2D211D]">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E6B79C] bg-white/80 p-4">
                  <p className="font-inter text-sm font-semibold text-[#5A4134]">Quantite</p>
                  <div className="mt-2 inline-flex items-center rounded-full border border-[#D5BBAA] bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3 py-1 text-[#582913]"
                      aria-label="Reduce quantity"
                    >
                      -
                    </button>
                    <span className="min-w-8 text-center font-inter text-base text-[#2D211D]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3 py-1 text-[#582913]"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E6B79C] bg-white/80 p-4">
                  <p className="font-inter text-sm font-semibold text-[#5A4134]">Couleur</p>
                  <div className="mt-2 flex items-center gap-2">
                    {product.colorOptions.map((color) => (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        className={`h-7 w-7 rounded-full border-2 ${
                          selectedColor === color.name ? 'border-[#582913]' : 'border-white'
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                        aria-label={`Select color ${color.name}`}
                      />
                    ))}
                  </div>
                  <p className="mt-2 font-inter text-xs text-[#5A4134]">{selectedColor}</p>
                </div>
              </div>

              <div className="rounded-xl border border-[#E6B79C] bg-white/80 p-4">
                <h2 className="font-cormorant-force text-2xl text-[#582913]">Avis clients</h2>
                <div className="mt-3 space-y-3">
                  {product.reviews.map((review) => (
                    <div key={review.author + review.text}>
                      <div className="mb-1 flex items-center justify-between">
                        <span className="font-inter text-sm font-semibold text-[#2D211D]">
                          {review.author}
                        </span>
                        <span className="flex items-center gap-1 text-[#944C22]">
                          {Array.from({ length: review.rating }).map((_, index) => (
                            <Star key={`${review.author}-${index}`} size={14} fill="currentColor" />
                          ))}
                        </span>
                      </div>
                      <p className="font-inter text-sm text-[#4A3A31]">{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOrderOpen(true)}
                className="rounded-full bg-[#944C22] px-8 py-3 font-inter text-base font-medium text-white hover:opacity-90"
              >
                Commander cette piece
              </button>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="font-cormorant-force text-3xl text-[#582913] md:text-4xl">
              Produits similaires
            </h2>
            <div className="mt-6 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {HERITAGE_ITEMS.filter((item) => item.id !== product.id)
                .slice(0, 4)
                .map((item) => (
                  <article
                    key={item.id}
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
                          href="/product-pages"
                          className="w-[96%] rounded-full border border-[#D28C64] px-7 py-2 text-center font-inter text-[16px] font-medium leading-none text-[#944C22] transition-colors hover:bg-[#944C22] hover:text-white"
                        >
                          Explorer la pièce
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </div>
      </section>

      <OrderModal
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        product={product}
        initialSpecialRequests={`Produit: ${product.name}\nQuantite: ${quantity}\nCouleur: ${selectedColor}`}
      />
    </>
  )
}
