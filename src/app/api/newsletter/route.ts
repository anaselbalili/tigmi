import { NextResponse } from 'next/server'
import { z } from '@/lib/zod'
import { rateLimit } from '@/lib/rateLimit'
import { notifyOwner, saveLocally } from '@/lib/orderDelivery'
import { clientIp, isSameOrigin, readJson } from '@/lib/http'

const schema = z.object({
  email: z.string().trim().max(120).pipe(z.email()),
  website: z.string().max(200).optional(),
})

const reply = (status: number, ok: boolean, message?: string) => NextResponse.json({ ok, message }, { status })

/** Newsletter sign-up: e-mails the address to the shop (Resend); saved to .orders/ in development. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return reply(403, false, 'Requête refusée.')
  if (!rateLimit(`newsletter:${clientIp(request)}`, 5, 10 * 60_000)) return reply(429, false, 'Trop de tentatives, réessayez plus tard.')

  const body = await readJson(request, 2_000)
  if (!body.ok) return reply(body.status, false, body.message)
  const parsed = schema.safeParse(body.data)
  if (!parsed.success) return reply(422, false, 'Adresse e-mail invalide.')
  if (parsed.data.website) return reply(200, true) // honeypot

  const { email } = parsed.data
  if (await notifyOwner('Nouvelle inscription à la newsletter', `Nouvelle inscription à la newsletter TIGMI : ${email}`, email)) {
    return reply(200, true)
  }
  if (process.env.NODE_ENV !== 'production') {
    await saveLocally('newsletter.jsonl', { email, at: new Date().toISOString() })
    return reply(200, true)
  }
  return reply(503, false, 'Inscription momentanément indisponible. Retrouvez-nous sur Instagram.')
}
