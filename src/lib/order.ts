/**
 * Order rules shared by the order form (client) and the order API (server).
 * The server never trusts prices or totals from the browser: it only receives
 * product ids, colours and quantities, and prices them from the catalogue.
 */

import { z } from '@/lib/zod'
import { getProduct } from '@/lib/products'
import type { Product } from '@/types'

export const MAX_LINE_QUANTITY = 20
export const MAX_LINES = 30

const text = (max: number) => z.string().trim().max(max)

export const customerSchema = z.object({
  fullName: text(80).min(2, 'Indiquez votre nom complet.'),
  email: z.string().trim().max(120).pipe(z.email('Adresse e-mail invalide.')),
  whatsapp: text(25).regex(/^\+?[0-9][0-9 ().-]{6,}$/, 'Numéro WhatsApp invalide (ex. +212 6 12 34 56 78).'),
  city: text(60).min(2, 'Indiquez votre ville.'),
  country: text(60).min(2, 'Indiquez votre pays.'),
  specialRequests: text(1000).optional().default(''),
})

export const orderRequestSchema = z.object({
  customer: customerSchema,
  lines: z
    .array(
      z.object({
        productId: z.string().max(80),
        color: z.string().max(40).optional(),
        quantity: z.number().int().min(1, 'Quantité invalide.').max(MAX_LINE_QUANTITY, `Maximum ${MAX_LINE_QUANTITY} pièces par article.`),
      })
    )
    .min(1, 'Votre commande est vide.')
    .max(MAX_LINES),
  /** Honeypot: hidden from people, bots fill it in. */
  website: z.string().max(200).optional(),
})

export type Customer = z.infer<typeof customerSchema>
export type OrderRequest = z.infer<typeof orderRequestSchema>

export type PricedLine = {
  product: Product
  color?: string
  quantity: number
  lineTotalMAD: number
  lineTotalEUR: number
}

/** Price the lines from the catalogue. Returns an error message for an unknown product or colour. */
export function priceLines(lines: OrderRequest['lines']): { lines: PricedLine[]; totalMAD: number; totalEUR: number } | { error: string } {
  const merged = new Map<string, PricedLine>()
  for (const line of lines) {
    const product = getProduct(line.productId)
    if (!product) return { error: 'Un article de votre panier n’existe plus. Actualisez la page.' }
    if (line.color !== undefined && !product.colorOptions.some((c) => c.name === line.color)) {
      return { error: `Couleur indisponible pour ${product.name}.` }
    }
    const key = `${product.id}::${line.color ?? ''}`
    const quantity = Math.min(MAX_LINE_QUANTITY, (merged.get(key)?.quantity ?? 0) + line.quantity)
    merged.set(key, {
      product,
      color: line.color,
      quantity,
      lineTotalMAD: product.priceMAD * quantity,
      lineTotalEUR: product.priceEUR * quantity,
    })
  }
  const priced = [...merged.values()]
  return {
    lines: priced,
    totalMAD: priced.reduce((s, l) => s + l.lineTotalMAD, 0),
    totalEUR: priced.reduce((s, l) => s + l.lineTotalEUR, 0),
  }
}

/** Short, readable order number, e.g. TG-261218-7K3Q. */
export function newOrderId(date = new Date()) {
  const ymd = date.toISOString().slice(2, 10).replaceAll('-', '')
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = crypto.getRandomValues(new Uint8Array(4))
  const suffix = [...bytes].map((b) => alphabet[b % alphabet.length]).join('')
  return `TG-${ymd}-${suffix}`
}
