import { NextResponse } from 'next/server'
import { z } from '@/lib/zod'
import { contactSchema } from '@/lib/contact'
import { rateLimit } from '@/lib/rateLimit'
import { notifyOwner, saveLocally } from '@/lib/orderDelivery'
import { clientIp, isSameOrigin, readJson } from '@/lib/http'

const requestSchema = contactSchema.extend({ website: z.string().max(200).optional() })

const reply = (status: number, body: { ok: boolean; message?: string; fieldErrors?: Record<string, string> }) =>
  NextResponse.json(body, { status })

/** Contact form: e-mails the message to the shop (Resend); saved to .orders/ in development. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return reply(403, { ok: false, message: 'Requête refusée.' })
  if (!rateLimit(`contact:${clientIp(request)}`, 5, 10 * 60_000)) {
    return reply(429, { ok: false, message: 'Trop de messages envoyés, réessayez dans quelques minutes.' })
  }

  const body = await readJson(request, 8_000)
  if (!body.ok) return reply(body.status, { ok: false, message: body.message })
  const parsed = requestSchema.safeParse(body.data)
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message
    return reply(422, { ok: false, message: 'Certains champs sont à corriger.', fieldErrors })
  }
  const { website, ...message } = parsed.data
  if (website) return reply(200, { ok: true }) // honeypot: pretend it worked

  const text = `Message reçu via le formulaire de contact TIGMI\n\nNom : ${message.name}\nE-mail : ${message.email}\nSujet : ${message.subject}\n\n${message.message}`
  if (await notifyOwner(`[Contact] ${message.subject} — ${message.name}`, text, message.email)) {
    return reply(200, { ok: true })
  }
  if (process.env.NODE_ENV !== 'production') {
    await saveLocally('contact.jsonl', { ...message, at: new Date().toISOString() })
    return reply(200, { ok: true })
  }
  return reply(503, { ok: false, message: 'Le formulaire est momentanément indisponible. Écrivez-nous sur Instagram.' })
}
