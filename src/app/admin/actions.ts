'use server'

import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { checkPassword, closeSession, isAdmin, openSession } from '@/lib/adminAuth'
import { rateLimit } from '@/lib/rateLimit'
import { LINE_STATUSES, type LineStatus } from '@/lib/reservationStatus'
import { deleteReservation, setLineStatus } from '@/lib/reservations'

// Server Actions are public endpoints: each one checks the session itself.
async function requireAdmin() {
  if (!(await isAdmin())) throw new Error('Session expirée')
}

export async function login(_previous: string | null, form: FormData): Promise<string | null> {
  const h = await headers()
  const ip = h.get('x-real-ip') || h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (!rateLimit(`admin:${ip}`, 5, 15 * 60_000)) return 'Trop de tentatives. Réessayez dans 15 minutes.'
  if (!checkPassword(String(form.get('password') ?? '').slice(0, 200))) return 'Mot de passe incorrect.'
  await openSession()
  revalidatePath('/admin')
  return null
}

export async function logout() {
  await closeSession()
  revalidatePath('/admin')
}

export async function changeStatus(lineId: string, status: LineStatus) {
  await requireAdmin()
  if (!/^\d{1,18}$/.test(lineId) || !Object.hasOwn(LINE_STATUSES, status)) throw new Error('Requête invalide')
  await setLineStatus(lineId, status)
  revalidatePath('/admin')
}

export async function removeReservation(id: string) {
  await requireAdmin()
  if (typeof id !== 'string' || id.length > 40) throw new Error('Requête invalide')
  await deleteReservation(id)
  revalidatePath('/admin')
}
