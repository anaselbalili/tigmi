/**
 * Simple in-memory rate limiter (per server instance). Enough to slow down spam on a small shop;
 * a shared store such as Upstash would be needed to enforce it across many serverless instances.
 */
const hits = new Map<string, number[]>()

export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= limit) {
    hits.set(key, recent)
    return false
  }
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) hits.clear() // keep memory bounded
  return true
}
