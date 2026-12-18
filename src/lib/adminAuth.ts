/** Server side only: password session for the private page (/admin). */
import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

const COOKIE = 'tigmi-admin'
const MAX_AGE = 7 * 24 * 3600

const password = () => {
  const value = process.env.ADMIN_PASSWORD ?? ''
  return value.length >= 12 ? value : null
}

export const adminConfigured = () => password() !== null

const digest = (value: string) => createHash('sha256').update(value).digest()
const sign = (expires: string, secret: string) => createHmac('sha256', secret).update(`tigmi-admin:${expires}`).digest('hex')

export function checkPassword(attempt: string) {
  const expected = password()
  return expected !== null && timingSafeEqual(digest(attempt), digest(expected))
}

/** The cookie holds only an expiry date and its signature. Changing the password closes every session. */
export async function openSession() {
  const secret = password()
  if (!secret) return
  const expires = String(Date.now() + MAX_AGE * 1000)
  ;(await cookies()).set(COOKIE, `${expires}.${sign(expires, secret)}`, {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    path: '/admin',
    maxAge: MAX_AGE,
  })
}

export async function closeSession() {
  ;(await cookies()).set(COOKIE, '', { path: '/admin', maxAge: 0 })
}

export async function isAdmin() {
  const secret = password()
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? '').split('.')
  if (!secret || !expires || !signature) return false
  return Number(expires) > Date.now() && timingSafeEqual(digest(signature), digest(sign(expires, secret)))
}
