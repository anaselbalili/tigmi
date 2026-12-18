import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { ProductArchCard } from '@/components/ProductArchCard'
import { FadeUp } from '@/components/Reveal'
import { CATEGORIES, getProduct, getSimilarProducts, PRODUCTS } from '@/lib/products'
import { RESERVATION_MODE } from '@/lib/orderMode'
import { SITE } from '@/lib/site'
import { ProductDetail } from './ProductDetail'

type Props = { params: Promise<{ id: string }> }

/** Every product page is generated at build time; unknown ids get the 404 page. */
export const dynamicParams = false

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).id)
  if (!product) return {}
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/produits/${product.id}` },
    openGraph: { title: product.name, description: product.description, images: [product.images[0]] },
  }
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).id)
  if (!product) notFound()

  const category = CATEGORIES.find((c) => c.id === product.category)
  const similar = getSimilarProducts(product)

  // Structured data for search engines. Ratings are left out while reviews are placeholders.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images.map((src) => `${SITE.url}${src}`),
    brand: { '@type': 'Brand', name: SITE.name },
    category: category?.label,
    offers: {
      '@type': 'Offer',
      price: product.priceMAD,
      priceCurrency: 'MAD',
      availability: RESERVATION_MODE ? 'https://schema.org/PreOrder' : 'https://schema.org/MadeToOrder',
      url: `${SITE.url}/produits/${product.id}`,
    },
  }

  return (
    <section className="py-10 md:py-16">
      <script
        type="application/ld+json"
        // JSON.stringify output with "<" escaped cannot close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <div className="mx-auto max-w-[100rem] px-4 lg:px-6">
        <nav aria-label="Fil d'Ariane" className="mb-6 font-inter text-sm text-[#7A5C4A]">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-[#944C22]">Accueil</Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/boutique" className="hover:text-[#944C22]">Boutique</Link>
            </li>
            {category && (
              <>
                <li aria-hidden>/</li>
                <li>
                  <Link href={`/boutique?categorie=${category.id}`} className="hover:text-[#944C22]">
                    {category.label}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden>/</li>
            <li className="text-[#582913]" aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <ProductDetail product={product} />

        <div className="mt-16 md:mt-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-cormorant-force text-3xl text-[#582913] md:text-4xl">Vous aimerez aussi</h2>
            <Link href="/boutique" className="inline-flex items-center gap-2 font-inter text-sm font-medium text-[#944C22] hover:underline">
              <ArrowLeft size={16} aria-hidden /> Retour à la boutique
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {similar.map((item, index) => (
              <li key={item.id} className="flex w-full justify-center">
                <FadeUp delay={index * 0.08} className="flex w-full justify-center">
                  <ProductArchCard product={item} />
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
