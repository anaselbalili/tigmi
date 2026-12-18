import { NextResponse } from 'next/server'
import { appendFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { z } from '@/lib/zod'
import { rateLimit } from '@/lib/rateLimit'
import { emailConfigured } from '@/lib/orderDelivery'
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
  if (emailConfigured()) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.ORDER_EMAIL_FROM || 'TIGMI <onboarding@resend.dev>',
        to: [process.env.ORDER_EMAIL_TO],
        subject: 'Nouvelle inscription à la newsletter',
        text: `Nouvelle inscription à la newsletter TIGMI : ${email}`,
        reply_to: email,
      }),
      signal: AbortSignal.timeout(10_000),
    }).catch(() => null)
    if (response?.ok) return reply(200, true)
    console.error('[newsletter] e-mail failed', response?.status)
  }

  if (process.env.NODE_ENV !== 'production') {
    const dir = path.join(process.cwd(), '.orders')
    await mkdir(dir, { recursive: true })
    await appendFile(path.join(dir, 'newsletter.jsonl'), JSON.stringify({ email, at: new Date().toISOString() }) + '\n')
    return reply(200, true)
  }
  return reply(503, false, 'Inscription momentanément indisponible. Retrouvez-nous sur Instagram.')
}
