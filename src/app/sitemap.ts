import type { MetadataRoute } from 'next'
import { CATEGORIES, PRODUCTS } from '@/lib/products'
import { SITE } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE.url}${path}`
  return [
    { url: url('/'), changeFrequency: 'weekly', priority: 1 },
    { url: url('/boutique'), changeFrequency: 'weekly', priority: 0.9 },
    ...CATEGORIES.map((c) => ({ url: url(`/boutique?categorie=${c.id}`), changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...PRODUCTS.map((p) => ({ url: url(`/produits/${p.id}`), changeFrequency: 'monthly' as const, priority: 0.8, images: p.images.map(url) })),
    { url: url('/contact'), changeFrequency: 'yearly', priority: 0.4 },
  ]
}
