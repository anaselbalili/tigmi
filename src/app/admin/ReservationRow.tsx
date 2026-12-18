'use client'

import { useState, useTransition } from 'react'
import { Mail, MessageCircle, Trash2 } from 'lucide-react'
import { formatMAD } from '@/lib/products'
import type { ReservationLine } from '@/lib/reservations'
import { LINE_STATUSES, whatsappDigits, type LineStatus } from '@/lib/reservationStatus'
import { changeStatus, removeReservation } from './actions'

const TONE: Record<LineStatus, string> = {
  waiting: 'border-[#E0B04A] bg-[#FDF6E3]',
  notified: 'border-[#668C8A] bg-[#EEF4F3]',
  confirmed: 'border-[#4F8A4B] bg-[#EEF6EC]',
  cancelled: 'border-[#D5C9BE] bg-[#F4F1ED] text-[#7A5C4A]',
}

/** "Your piece is ready" message, sent by the owner from their own WhatsApp or mailbox. */
function readyMessage(line: ReservationLine) {
  const piece = `${line.productName}${line.color ? ` (${line.color})` : ''}${line.quantity > 1 ? ` × ${line.quantity}` : ''}`
  return `Bonjour ${line.fullName},\n\nBonne nouvelle : votre pièce TIGMI est disponible !\n\n${piece} — ${formatMAD(line.unitMAD * line.quantity)}, hors livraison\nRéservation ${line.reservationId}\n\nSouhaitez-vous la confirmer ? Répondez-nous avec votre adresse, et nous organisons la livraison à ${line.city}.\n\nL’équipe TIGMI`
}

/** `date` is formatted by the server: time zone data can differ from one browser to another. */
export function ReservationRow({ line, date }: { line: ReservationLine; date: string }) {
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState(false)
  const run = (task: () => Promise<void>) => {
    setError(false)
    startTransition(async () => {
      try {
        await task()
      } catch {
        setError(true)
      }
    })
  }

  const digits = whatsappDigits(line.whatsapp, line.country)
  const message = readyMessage(line)
  const markNotified = () => {
    if (line.status === 'waiting') run(() => changeStatus(line.lineId, 'notified'))
  }
  const contactClass = 'inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-inter text-sm font-medium transition-opacity hover:opacity-85'

  return (
    <li className={`flex flex-col gap-4 border-t border-[#EFD9CB] py-5 lg:flex-row lg:items-center lg:justify-between ${pending ? 'opacity-60' : ''}`}>
      <div className="min-w-0 font-inter text-sm text-[#3E2B22]">
        <p className="text-base font-semibold text-[#2D211D]">
          {line.fullName} <span className="font-normal text-[#7A5C4A]">· {line.city}, {line.country}</span>
        </p>
        <p className="mt-0.5">
          {line.quantity} pièce{line.quantity > 1 ? 's' : ''}
          {line.color ? ` · ${line.color}` : ''} · {formatMAD(line.unitMAD * line.quantity)}
        </p>
        <p className="mt-0.5 break-words text-[#7A5C4A]">
          {line.whatsapp} · {line.email}
        </p>
        <p className="mt-0.5 text-xs text-[#7A5C4A]">
          {line.reservationId} · {date}
        </p>
        {line.specialRequests && <p className="mt-2 whitespace-pre-line break-words rounded-lg bg-[#F3EEE7] px-3 py-2">{line.specialRequests}</p>}
        {error && <p role="alert" className="mt-2 text-red-700">Non enregistré. Actualisez la page et réessayez.</p>}
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {digits ? (
          <a href={`https://wa.me/${digits}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" onClick={markNotified} className={`${contactClass} bg-[#12703C] text-white`}>
            <MessageCircle size={16} aria-hidden /> Prévenir
          </a>
        ) : (
          <span className="font-inter text-xs text-[#7A5C4A]">Indicatif du pays manquant</span>
        )}
        <a href={`mailto:${encodeURIComponent(line.email)}?subject=${encodeURIComponent('TIGMI — votre pièce est disponible')}&body=${encodeURIComponent(message.replace(/\n/g, '\r\n'))}`} onClick={markNotified} className={`${contactClass} border border-[#944C22] text-[#944C22]`}>
          <Mail size={16} aria-hidden /> E-mail
        </a>
        <select
          aria-label={`Statut de ${line.fullName}`}
          value={line.status}
          disabled={pending}
          onChange={(e) => {
            const status = e.target.value as LineStatus
            run(() => changeStatus(line.lineId, status))
          }}
          className={`min-h-11 rounded-full border px-3 font-inter text-sm font-medium ${TONE[line.status]}`}
        >
          {Object.entries(LINE_STATUSES).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <button
          type="button"
          disabled={pending}
          aria-label={`Supprimer la réservation ${line.reservationId}`}
          onClick={() => {
            if (window.confirm(`Supprimer définitivement la réservation ${line.reservationId} de ${line.fullName}, avec toutes ses pièces ?`)) {
              run(() => removeReservation(line.reservationId))
            }
          }}
          className="flex h-11 w-11 items-center justify-center rounded-full text-[#7A5C4A] hover:bg-red-50 hover:text-red-700"
        >
          <Trash2 size={17} aria-hidden />
        </button>
      </div>
    </li>
  )
}
