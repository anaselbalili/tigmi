import { NextResponse } from 'next/server'
import { newOrderId, orderRequestSchema, priceLines } from '@/lib/order'
import { deliverOrder, whatsappUrl, type PlacedOrder } from '@/lib/orderDelivery'
import { databaseConfigured, saveReservation } from '@/lib/reservations'
import { rateLimit } from '@/lib/rateLimit'
import { clientIp, isSameOrigin, readJson } from '@/lib/http'

export type OrderResponse =
  | { ok: true; orderId: string; totalMAD: number; customerEmailed: boolean; whatsappUrl?: string; needsWhatsApp: boolean }
  | { ok: false; message: string; fieldErrors?: Record<string, string> }

const fail = (status: number, message: string, fieldErrors?: Record<string, string>) =>
  NextResponse.json<OrderResponse>({ ok: false, message, fieldErrors }, { status })

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail(403, 'Requête refusée.')
  if (!rateLimit(`order:${clientIp(request)}`, 5, 10 * 60_000)) {
    return fail(429, 'Trop de tentatives. Réessayez dans quelques minutes ou contactez-nous sur Instagram.')
  }

  const body = await readJson(request)
  if (!body.ok) return fail(body.status, body.message)

  const parsed = orderRequestSchema.safeParse(body.data)
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] === 'customer' && issue.path.length > 1 ? issue.path[1] : issue.path[0])
      fieldErrors[key] ??= issue.message
    }
    return fail(422, 'Certaines informations sont à corriger.', fieldErrors)
  }

  const { customer, lines, website } = parsed.data
  const id = newOrderId()

  // Honeypot filled in: answer like a success so bots learn nothing, but deliver nothing.
  if (website) {
    return NextResponse.json<OrderResponse>({ ok: true, orderId: id, totalMAD: 0, customerEmailed: false, needsWhatsApp: false })
  }

  const priced = priceLines(lines)
  if ('error' in priced) return fail(422, priced.error)

  const order: PlacedOrder = { id, createdAt: new Date().toISOString(), customer, ...priced }
  let saved = false
  if (databaseConfigured()) {
    try {
      await saveReservation(order)
      saved = true
    } catch (error) {
      console.error(`[order ${id}] not saved in the database`, error)
    }
  }
  const delivery = await deliverOrder(order, saved)
  const waUrl = whatsappUrl(order)

  // Never tell a customer the order went through when nobody will receive it.
  if (!saved && !delivery.ownerNotified && !delivery.savedLocally) {
    if (!waUrl) {
      console.error(`[order ${id}] no delivery channel available`)
      return fail(503, 'Le service est momentanément indisponible. Écrivez-nous sur Instagram, nous vous répondons vite.')
    }
    return NextResponse.json<OrderResponse>({
      ok: true,
      orderId: id,
      totalMAD: order.totalMAD,
      customerEmailed: false,
      whatsappUrl: waUrl,
      needsWhatsApp: true,
    })
  }

  return NextResponse.json<OrderResponse>({
    ok: true,
    orderId: id,
    totalMAD: order.totalMAD,
    customerEmailed: delivery.customerEmailed,
    whatsappUrl: waUrl,
    needsWhatsApp: false,
  })
}
