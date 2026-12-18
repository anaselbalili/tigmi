/**
 * Small guards shared by the API routes (server only).
 */

/** Client IP for rate limiting (Vercel sets x-real-ip / x-forwarded-for). */
export function clientIp(request: Request) {
  return (
    request.headers.get('x-real-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'local'
  )
}

/**
 * Accept only requests sent by this site's own pages: blocks other websites from
 * submitting forms on a visitor's behalf. Requests without an Origin header
 * (e.g. curl, server-to-server) are judged by Sec-Fetch-Site when present.
 */
export function isSameOrigin(request: Request) {
  const site = request.headers.get('sec-fetch-site')
  if (site && site !== 'same-origin' && site !== 'none') return false
  const origin = request.headers.get('origin')
  if (!origin) return true
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host')
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

export type BodyResult = { ok: true; data: unknown } | { ok: false; status: number; message: string }

/** Read a JSON body with a size cap and a content-type check. */
export async function readJson(request: Request, maxBytes = 16_000): Promise<BodyResult> {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return { ok: false, status: 415, message: 'Requête invalide.' }
  }
  const declared = Number(request.headers.get('content-length') || 0)
  if (declared > maxBytes) return { ok: false, status: 413, message: 'Requête trop volumineuse.' }
  const text = await request.text()
  if (text.length > maxBytes) return { ok: false, status: 413, message: 'Requête trop volumineuse.' }
  try {
    return { ok: true, data: JSON.parse(text) }
  } catch {
    return { ok: false, status: 400, message: 'Requête invalide.' }
  }
}
