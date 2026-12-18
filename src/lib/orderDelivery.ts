/**
 * Server side only: how a validated order reaches the shop.
 *
 * 1. E-mail through Resend's HTTP API when RESEND_API_KEY + ORDER_EMAIL_TO are set
 *    (owner notification, plus an acknowledgement to the customer when the sender domain allows it).
 * 2. In development, without database or e-mail settings, the order is saved to `.orders/<id>.json`
 *    so the flow can be tested end to end.
 * 3. A pre-filled WhatsApp link (when SITE.whatsapp is set) is always offered to the customer.
 */

import { appendFile, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { Customer, PricedLine } from '@/lib/order'
import { ORDER_COPY } from '@/lib/orderMode'
import { formatMAD } from '@/lib/products'
import { SITE } from '@/lib/site'

export type PlacedOrder = {
  id: string
  createdAt: string
  customer: Customer
  lines: PricedLine[]
  totalMAD: number
  totalEUR: number
}

const NOUN = ORDER_COPY.noun[0].toUpperCase() + ORDER_COPY.noun.slice(1)

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const lineLabel = (line: PricedLine) =>
  `${line.product.name}${line.color ? ` (${line.color})` : ''} × ${line.quantity}`

export function orderText(order: PlacedOrder) {
  const c = order.customer
  return [
    `${NOUN} ${order.id}`,
    '',
    ...order.lines.map((l) => `• ${lineLabel(l)} — ${formatMAD(l.lineTotalMAD)}`),
    `Total : ${formatMAD(order.totalMAD)}`,
    '',
    `Nom : ${c.fullName}`,
    `E-mail : ${c.email}`,
    `WhatsApp : ${c.whatsapp}`,
    `Ville : ${c.city}, ${c.country}`,
    c.specialRequests ? `Demandes : ${c.specialRequests}` : '',
  ]
    .filter((l, i, all) => l !== '' || all[i - 1] !== '')
    .join('\n')
}

function orderHtml(order: PlacedOrder, intro: string) {
  const rows = order.lines
    .map(
      (l) =>
        `<tr><td style="padding:6px 0">${escapeHtml(lineLabel(l))}</td><td style="padding:6px 0;text-align:right">${formatMAD(l.lineTotalMAD)}</td></tr>`
    )
    .join('')
  const c = order.customer
  return `<div style="font-family:Arial,sans-serif;color:#2D211D;max-width:560px">
  <h2 style="color:#944C22;margin:0 0 8px">TIGMI — ${ORDER_COPY.noun} ${order.id}</h2>
  <p>${escapeHtml(intro)}</p>
  <table style="width:100%;border-collapse:collapse;border-top:1px solid #E6B79C;border-bottom:1px solid #E6B79C">${rows}
  <tr><td style="padding:8px 0;font-weight:bold">Total</td><td style="padding:8px 0;text-align:right;font-weight:bold">${formatMAD(order.totalMAD)}</td></tr></table>
  <p style="margin-top:16px;line-height:1.6">${escapeHtml(c.fullName)}<br>${escapeHtml(c.email)}<br>WhatsApp : ${escapeHtml(c.whatsapp)}<br>${escapeHtml(c.city)}, ${escapeHtml(c.country)}</p>
  ${c.specialRequests ? `<p><strong>Demandes :</strong> ${escapeHtml(c.specialRequests)}</p>` : ''}
  <p style="color:#7A5C4A;font-size:13px">${ORDER_COPY.emailFooter}</p>
</div>`
}

async function sendEmail(to: string, subject: string, html: string, text: string, replyTo?: string) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.ORDER_EMAIL_FROM || 'TIGMI <onboarding@resend.dev>',
      to: [to],
      subject,
      html,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  })
  if (!response.ok) throw new Error(`Resend ${response.status}: ${await response.text()}`)
}

export const emailConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.ORDER_EMAIL_TO)

/** Plain-text e-mail to the shop owner (newsletter, contact form). Returns false if not sent. */
export async function notifyOwner(subject: string, text: string, replyTo?: string): Promise<boolean> {
  if (!emailConfigured()) return false
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.ORDER_EMAIL_FROM || 'TIGMI <onboarding@resend.dev>',
      to: [process.env.ORDER_EMAIL_TO],
      subject,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null)
  if (!response?.ok) console.error('[mail] sending failed', response?.status)
  return Boolean(response?.ok)
}

/** Development only: keep a local copy in .orders/ (git-ignored). */
export async function saveLocally(file: string, entry: unknown) {
  const dir = path.join(process.cwd(), '.orders')
  await mkdir(dir, { recursive: true })
  await appendFile(path.join(dir, file), JSON.stringify(entry) + '\n')
}

export function whatsappUrl(order: PlacedOrder) {
  if (!SITE.whatsapp) return undefined
  const message = `Bonjour TIGMI, voici ma ${ORDER_COPY.noun} ${order.id} :\n\n${orderText(order)}`
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
}

export type DeliveryResult = { ownerNotified: boolean; customerEmailed: boolean; savedLocally: boolean }

export async function deliverOrder(order: PlacedOrder, savedInDatabase = false): Promise<DeliveryResult> {
  const result: DeliveryResult = { ownerNotified: false, customerEmailed: false, savedLocally: false }
  const text = orderText(order)

  if (emailConfigured()) {
    try {
      await sendEmail(
        process.env.ORDER_EMAIL_TO!,
        `Nouvelle ${ORDER_COPY.noun} ${order.id} — ${formatMAD(order.totalMAD)}`,
        orderHtml(order, `Nouvelle ${ORDER_COPY.noun} reçue sur le site.`),
        text,
        order.customer.email
      )
      result.ownerNotified = true
    } catch (error) {
      console.error(`[order ${order.id}] owner e-mail failed`, error)
    }
    // The acknowledgement needs a verified sender domain; its failure never blocks the order.
    if (result.ownerNotified) {
      try {
        await sendEmail(
          order.customer.email,
          `TIGMI — votre ${ORDER_COPY.noun} ${order.id}`,
          orderHtml(order, ORDER_COPY.emailIntro),
          text
        )
        result.customerEmailed = true
      } catch (error) {
        console.warn(`[order ${order.id}] customer acknowledgement not sent`, error)
      }
    }
  }

  if (!savedInDatabase && !result.ownerNotified && process.env.NODE_ENV !== 'production') {
    const dir = path.join(process.cwd(), '.orders')
    await mkdir(dir, { recursive: true })
    await writeFile(path.join(dir, `${order.id}.json`), JSON.stringify(order, null, 2))
    console.info(`[order ${order.id}] e-mail not configured: saved to .orders/${order.id}.json`)
    result.savedLocally = true
  }

  return result
}
