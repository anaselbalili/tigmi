/** Follow-up of one reserved piece (shared by the private page and the server). */
export const LINE_STATUSES = {
  waiting: 'En attente',
  notified: 'Prévenu',
  confirmed: 'Confirmé',
  cancelled: 'Annulé',
} as const

export type LineStatus = keyof typeof LINE_STATUSES

/** Number as wa.me expects it (digits with country code), or null when the country code is unknown. */
export function whatsappDigits(raw: string, country: string): string | null {
  const digits = raw.replace(/\D/g, '')
  if (raw.trim().startsWith('+')) return digits.replace(/^2120/, '212')
  if (digits.startsWith('00')) return digits.slice(2)
  const isMorocco = /^(maroc|morocco|المغرب)$/i.test(country.trim())
  if (digits.startsWith('212')) return digits
  if (isMorocco && /^0\d{9}$/.test(digits)) return `212${digits.slice(1)}`
  if (isMorocco && /^[5-7]\d{8}$/.test(digits)) return `212${digits}`
  return null
}
