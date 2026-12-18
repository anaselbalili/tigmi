'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import { ProductArchCard } from '@/components/ProductArchCard'
import { FadeUp } from '@/components/Reveal'
import { useCartStore } from '@/lib/cartStore'
import { PRODUCTS } from '@/lib/products'

export function FavoritesView() {
  // Favourites live in localStorage; LayoutClient loads them after hydration.
  const favorites = useCartStore((state) => state.favorites)
  const products = PRODUCTS.filter((p) => favorites.includes(p.id))

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-[100rem] px-4 lg:px-6">
        <h1 className="font-cormorant-force text-4xl font-semibold text-[#582913] md:text-5xl">Mes favoris</h1>
        <p className="mt-2 font-inter text-[#7A5C4A]">
          {products.length
            ? `${products.length} pièce${products.length > 1 ? 's' : ''} mise${products.length > 1 ? 's' : ''} de côté, enregistrée${products.length > 1 ? 's' : ''} dans ce navigateur.`
            : 'Les pièces que vous aimez, gardées de côté.'}
        </p>

        {products.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#E6B79C] bg-white/90 p-12 text-center">
            <Heart className="mx-auto mb-4 text-tigmi-border" size={48} aria-hidden />
            <h2 className="font-cormorant-force text-2xl font-semibold text-[#2D211D]">Aucun favori pour l&apos;instant</h2>
            <p className="mx-auto mt-2 max-w-md font-inter text-[#7A5C4A]">
              Touchez le cœur sur une pièce pour la retrouver ici.
            </p>
            <Link
              href="/boutique"
              className="mt-6 inline-block rounded-full bg-[#944C22] px-8 py-3 font-inter font-medium text-white hover:opacity-90"
            >
              Voir la boutique
            </Link>
          </div>
        ) : (
          <ul className="mt-8 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {products.map((product, index) => (
              <li key={product.id} className="flex w-full justify-center">
                <FadeUp delay={(index % 4) * 0.08} className="flex w-full justify-center">
                  <ProductArchCard product={product} />
                </FadeUp>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
