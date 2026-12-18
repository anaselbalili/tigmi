import type { Metadata } from 'next'
import Image from 'next/image'
import { adminConfigured, isAdmin } from '@/lib/adminAuth'
import { formatMAD, getProduct } from '@/lib/products'
import { databaseConfigured, listReservationLines, type ReservationLine } from '@/lib/reservations'
import { logout } from './actions'
import { LoginForm } from './LoginForm'
import { ReservationRow } from './ReservationRow'

export const metadata: Metadata = { title: 'Réservations', robots: { index: false, follow: false } }

const DATE = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Casablanca' })

const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? 's' : ''}`
const people = (lines: ReservationLine[]) => new Set(lines.map((l) => l.email.toLowerCase())).size
const pieces = (lines: ReservationLine[]) => lines.reduce((sum, l) => sum + l.quantity, 0)

/** Private page: what people reserved, piece by piece, and the buttons to tell them it is ready. */
export default async function AdminPage() {
  const signedIn = await isAdmin()

  if (!signedIn) {
    return (
      <section className="px-4 py-16">
        <h1 className="text-center font-cormorant-force text-4xl font-semibold text-[#582913]">Espace atelier</h1>
        {adminConfigured() ? <LoginForm /> : <p className="mt-6 text-center font-inter text-[#5A4134]">Cette page n&apos;est pas encore activée.</p>}
      </section>
    )
  }

  let lines: ReservationLine[] = []
  let problem = databaseConfigured() ? null : 'Aucune base de données configurée (DATABASE_URL).'
  if (!problem) {
    try {
      lines = await listReservationLines()
    } catch (error) {
      console.error('[admin] reservations unavailable', error)
      problem = 'La base de données ne répond pas. Réessayez dans un instant.'
    }
  }

  const active = lines.filter((l) => l.status !== 'cancelled')
  const byProduct = Map.groupBy(lines, (l) => l.productId)
  const groups = [...byProduct.entries()]
    .map(([id, all]) => ({ id, all, active: all.filter((l) => l.status !== 'cancelled') }))
    .sort((a, b) => pieces(b.active) - pieces(a.active))

  const stats = [
    { label: 'Personnes intéressées', value: String(people(active)) },
    { label: 'Pièces réservées', value: String(pieces(active)) },
    { label: 'À prévenir', value: String(active.filter((l) => l.status === 'waiting').length) },
    { label: 'Valeur réservée', value: formatMAD(active.reduce((sum, l) => sum + l.unitMAD * l.quantity, 0)) },
  ]

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 lg:px-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-cormorant-force text-4xl font-semibold text-[#582913] md:text-5xl">Réservations</h1>
        <form action={logout}>
          <button className="min-h-11 rounded-full border border-[#944C22] px-4 font-inter text-sm font-medium text-[#944C22]">Se déconnecter</button>
        </form>
      </div>

      {problem ? (
        <p role="alert" className="mt-8 rounded-xl bg-red-50 p-4 font-inter text-red-700">{problem}</p>
      ) : (
        <>
          <dl className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end rounded-2xl border border-[#E6B79C] bg-white/90 p-4">
                <dt className="font-inter text-sm text-[#7A5C4A]">{s.label}</dt>
                <dd className="font-inter text-2xl font-semibold tabular-nums text-[#2D211D]">{s.value}</dd>
              </div>
            ))}
          </dl>

          {groups.length === 0 && (
            <p className="mt-8 rounded-2xl border border-[#E6B79C] bg-white/90 p-10 text-center font-inter text-[#5A4134]">Aucune réservation pour le moment.</p>
          )}

          {groups.map((group) => {
            const image = getProduct(group.id)?.images[0]
            const colors = [...Map.groupBy(group.active.filter((l) => l.color), (l) => l.color!)].map(([color, ls]) => `${color} × ${pieces(ls)}`)
            return (
              <section key={group.id} className="mt-6 rounded-2xl border border-[#E6B79C] bg-white/90 px-4 pt-4 sm:px-6">
                <div className="flex items-center gap-4 pb-4">
                  {image && <Image src={image} alt="" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-xl object-cover" />}
                  <div>
                    <h2 className="font-cormorant-force text-2xl font-semibold text-[#2D211D]">{group.all[0].productName}</h2>
                    <p className="font-inter text-sm text-[#5A4134]">
                      {plural(pieces(group.active), 'pièce')} · {plural(people(group.active), 'personne')}
                      {colors.length > 0 && ` · ${colors.join(', ')}`}
                    </p>
                  </div>
                </div>
                <ul>
                  {group.all.map((line) => (
                    <ReservationRow key={line.lineId} line={line} date={DATE.format(line.createdAt)} />
                  ))}
                </ul>
              </section>
            )
          })}
        </>
      )}
    </section>
  )
}
