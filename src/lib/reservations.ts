/**
 * Server side only: reservations and orders saved in PostgreSQL (DATABASE_URL).
 * One row per customer request, one row per piece, so each piece has its own follow-up status.
 */
import postgres from 'postgres'
import type { PlacedOrder } from '@/lib/orderDelivery'
import type { LineStatus } from '@/lib/reservationStatus'

export const databaseConfigured = () => Boolean(process.env.DATABASE_URL)

// Kept on globalThis so hot reload in development does not open new connections each time.
const store = globalThis as unknown as { tigmiSql?: postgres.Sql; tigmiSchema?: Promise<unknown> }

async function db() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set')
  // prepare: false keeps it compatible with the connection poolers of hosted databases.
  const sql = (store.tigmiSql ??= postgres(process.env.DATABASE_URL, {
    max: 5,
    idle_timeout: 20,
    connect_timeout: 10,
    prepare: false,
    onnotice: () => {},
  }))
  store.tigmiSchema ??= sql
    .unsafe(
      `create table if not exists reservations (
         id text primary key,
         created_at timestamptz not null default now(),
         full_name text not null,
         email text not null,
         whatsapp text not null,
         city text not null,
         country text not null,
         special_requests text not null default ''
       );
       create table if not exists reservation_lines (
         id bigint generated always as identity primary key,
         reservation_id text not null references reservations(id) on delete cascade,
         product_id text not null,
         product_name text not null,
         color text,
         quantity int not null check (quantity > 0),
         unit_mad int not null,
         status text not null default 'waiting' check (status in ('waiting', 'notified', 'confirmed', 'cancelled')),
         updated_at timestamptz not null default now()
       );
       create index if not exists reservation_lines_reservation on reservation_lines (reservation_id);`
    )
    .catch((error) => {
      store.tigmiSchema = undefined // try again on the next request
      throw error
    })
  await store.tigmiSchema
  return sql
}

export async function saveReservation(order: PlacedOrder) {
  const sql = await db()
  const c = order.customer
  await sql.begin(async (tx) => {
    await tx`insert into reservations (id, created_at, full_name, email, whatsapp, city, country, special_requests)
      values (${order.id}, ${order.createdAt}, ${c.fullName}, ${c.email}, ${c.whatsapp}, ${c.city}, ${c.country}, ${c.specialRequests})`
    for (const line of order.lines) {
      await tx`insert into reservation_lines (reservation_id, product_id, product_name, color, quantity, unit_mad)
        values (${order.id}, ${line.product.id}, ${line.product.name}, ${line.color ?? null}, ${line.quantity}, ${line.product.priceMAD})`
    }
  })
}

export type ReservationLine = {
  lineId: string
  reservationId: string
  createdAt: Date
  fullName: string
  email: string
  whatsapp: string
  city: string
  country: string
  specialRequests: string
  productId: string
  productName: string
  color: string | null
  quantity: number
  unitMAD: number
  status: LineStatus
}

/** Every reserved piece, first come first served. */
export async function listReservationLines(): Promise<ReservationLine[]> {
  const sql = await db()
  return sql<ReservationLine[]>`
    select l.id::text as "lineId", r.id as "reservationId", r.created_at as "createdAt", r.full_name as "fullName",
           r.email, r.whatsapp, r.city, r.country, r.special_requests as "specialRequests",
           l.product_id as "productId", l.product_name as "productName", l.color, l.quantity, l.unit_mad as "unitMAD", l.status
    from reservation_lines l join reservations r on r.id = l.reservation_id
    order by r.created_at, l.id`
}

export async function setLineStatus(lineId: string, status: LineStatus) {
  const sql = await db()
  await sql`update reservation_lines set status = ${status}, updated_at = now() where id = ${lineId}::bigint`
}

/** Erase a customer's whole reservation, personal details included. */
export async function deleteReservation(id: string) {
  const sql = await db()
  await sql`delete from reservations where id = ${id}`
}
