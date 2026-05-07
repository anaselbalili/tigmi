/**
 * Tigmi Mock Product Data
 * 6 handcrafted Moroccan products with artisan and region information
 */

import type { Product } from '@/types'

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Zellige Mirror',
    priceMAD: 890,
    priceEUR: 89,
    category: 'mirrors',
    description: 'Handcrafted mirror with traditional zellige tile frame, authentic Moroccan craftsmanship',
    imageUrl: '/images/product-1.jpg',
    artisan: 'Hassan',
    region: 'Fes',
  },
  {
    id: '2',
    name: 'Beni Ourain Rug',
    priceMAD: 1200,
    priceEUR: 120,
    category: 'rugs',
    description: 'Authentic Berber rug with traditional geometric patterns, woven with natural wool',
    imageUrl: '/images/product-2.jpg',
    artisan: 'Fatima',
    region: 'Middle Atlas',
  },
  {
    id: '3',
    name: 'Tadelakt Vase',
    priceMAD: 350,
    priceEUR: 35,
    category: 'pottery',
    description: 'Hand-shaped tadelakt pottery with traditional waterproofing technique',
    imageUrl: '/images/product-3.jpg',
    artisan: 'Youssef',
    region: 'Marrakech',
  },
  {
    id: '4',
    name: 'Copper Lantern',
    priceMAD: 280,
    priceEUR: 28,
    category: 'lanterns',
    description: 'Handbeaten copper lantern with intricate geometric patterns and colored glass',
    imageUrl: '/images/product-4.jpg',
    artisan: 'Ahmed',
    region: 'Tiznit',
  },
  {
    id: '5',
    name: 'Khamsa Wall Art',
    priceMAD: 450,
    priceEUR: 45,
    category: 'mirrors',
    description: 'Decorative Khamsa hand wall art with mirror accents and traditional symbolism',
    imageUrl: '/images/product-5.jpg',
    artisan: 'Khadija',
    region: 'Fes',
  },
  {
    id: '6',
    name: 'Woven Basket',
    priceMAD: 220,
    priceEUR: 22,
    category: 'baskets',
    description: 'Handwoven storage basket with natural fibers and traditional Amazigh patterns',
    imageUrl: '/images/product-6.jpg',
    artisan: 'Amina',
    region: 'Taroudant',
  },
]
