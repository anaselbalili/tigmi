'use client'

import { useCallback, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { CheckCircle, Copy, Loader2, MessageCircle, X } from 'lucide-react'
import type { CartItem } from '@/types'
import type { OrderResponse } from '@/app/api/order/route'
import { customerSchema, type Customer } from '@/lib/order'
import { formatMAD } from '@/lib/products'
import { useDialog } from '@/components/useDialog'

interface OrderModalProps {
  isOpen: boolean
  onClose: () => void
  /** The lines to order: the whole cart, or a single product from its page. */
  cartItems: CartItem[]
  /** Called once the order is accepted (e.g. to empty the cart). */
  onSuccess?: () => void
}

/** The form is mounted only while open, so every opening starts fresh; it animates in and out. */
export function OrderModal({ isOpen, ...props }: OrderModalProps) {
  return <AnimatePresence>{isOpen && <OrderModalContent key="order-modal" {...props} />}</AnimatePresence>
}

type Field = keyof Customer
type Placed = Extract<OrderResponse, { ok: true }>

const FIELDS: { name: Field; label: string; type?: string; autoComplete: string; placeholder?: string; half?: boolean }[] = [
  { name: 'fullName', label: 'Nom complet', autoComplete: 'name' },
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
  { name: 'whatsapp', label: 'Numéro WhatsApp', type: 'tel', autoComplete: 'tel', placeholder: '+212 6 12 34 56 78' },
  { name: 'city', label: 'Ville', autoComplete: 'address-level2', half: true },
  { name: 'country', label: 'Pays', autoComplete: 'country-name', half: true, placeholder: 'Maroc' },
]

function OrderModalContent({ onClose, cartItems, onSuccess }: Omit<OrderModalProps, 'isOpen'>) {
  const formId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const [values, setValues] = useState<Customer>({
    fullName: '',
    email: '',
    whatsapp: '',
    city: '',
    country: 'Maroc',
    specialRequests: '',
  })
  const [website, setWebsite] = useState('') // honeypot
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [placed, setPlaced] = useState<Placed | null>(null)
  const [copied, setCopied] = useState(false)

  const totalMAD = cartItems.reduce((sum, item) => sum + item.product.priceMAD * item.quantity, 0)

  const close = useCallback(() => onClose(), [onClose])
  useDialog(true, close, dialogRef, 'input[name="fullName"]')

  const validateField = (name: Field, value: string) => {
    const result = customerSchema.shape[name].safeParse(value)
    setErrors((prev) => ({ ...prev, [name]: result.success ? undefined : result.error.issues[0]?.message }))
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as Field
    setValues((prev) => ({ ...prev, [name]: e.target.value }))
    if (errors[name]) validateField(name, e.target.value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError(null)

    const check = customerSchema.safeParse(values)
    if (!check.success) {
      const next: Partial<Record<Field, string>> = {}
      for (const issue of check.error.issues) next[issue.path[0] as Field] ??= issue.message
      setErrors(next)
      dialogRef.current?.querySelector<HTMLInputElement>(`[name="${Object.keys(next)[0]}"]`)?.focus()
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Only ids, colours and quantities: the server prices the order itself.
        body: JSON.stringify({
          customer: check.data,
          lines: cartItems.map((item) => ({ productId: item.product.id, color: item.color, quantity: item.quantity })),
          website,
        }),
      })
      const data = (await response.json().catch(() => null)) as OrderResponse | null
      if (!data) throw new Error()
      if (!data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors as Partial<Record<Field, string>>)
        setFormError(data.message)
        return
      }
      setPlaced(data)
      onSuccess?.()
    } catch {
      setFormError('Connexion impossible. Vérifiez votre réseau et réessayez.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const copyOrderId = async () => {
    if (!placed) return
    try {
      await navigator.clipboard.writeText(placed.orderId)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard blocked: the number stays visible on screen.
    }
  }

  const inputClass = (name: Field) =>
    `w-full rounded-lg border-2 bg-white px-3 py-2.5 font-inter text-[15px] text-[#2D211D] outline-none transition-colors focus:border-[#944C22] ${
      errors[name] ? 'border-red-400' : 'border-tigmi-border'
    }`

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <motion.div
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={onClose}
        role="presentation"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        ref={dialogRef}
        initial={{ opacity: 0, y: 48, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.98, transition: { duration: 0.22 } }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${formId}-title`}
        className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
      >
        <div className="flex items-center justify-between bg-tigmi-dark px-5 py-4 text-tigmi-gold sm:px-6">
          <div>
            <h2 id={`${formId}-title`} className="font-garamond text-2xl font-semibold">
              {placed ? 'Commande envoyée' : 'Finaliser la commande'}
            </h2>
            <p className="mt-0.5 font-inter text-xs text-tigmi-sand/80">Sans paiement en ligne · confirmation sous 24 h</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-md p-1 transition-colors hover:text-white" aria-label="Fermer">
            <X size={24} />
          </button>
        </div>

        <div className="overflow-y-auto" data-lenis-prevent>
          {placed ? (
            <div className="flex flex-col items-center px-6 py-10 text-center pb-[max(2.5rem,env(safe-area-inset-bottom))]" aria-live="polite">
              <motion.div initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }}>
                <CheckCircle className="mb-4 text-[#668C8A]" size={60} aria-hidden />
              </motion.div>
              <h3 className="font-garamond text-3xl font-semibold text-tigmi-dark">
                {placed.needsWhatsApp ? 'Plus qu’une étape' : 'Merci, c’est noté !'}
              </h3>
              <p className="mt-3 font-inter text-sm text-tigmi-stone">Votre numéro de commande</p>
              <button
                type="button"
                onClick={copyOrderId}
                className="mt-1 inline-flex items-center gap-2 rounded-full border border-tigmi-border px-4 py-1.5 font-mono text-lg font-semibold tracking-wide text-[#944C22] hover:border-[#944C22]"
                aria-label={`Copier le numéro de commande ${placed.orderId}`}
              >
                {placed.orderId} <Copy size={15} aria-hidden />
              </button>
              <span className="mt-1 h-4 font-inter text-xs text-[#668C8A]">{copied ? 'Copié !' : ''}</span>

              <p className="mt-4 max-w-md font-inter text-[15px] leading-relaxed text-[#3E2B22]">
                {placed.needsWhatsApp
                  ? 'Envoyez-nous le récapitulatif sur WhatsApp pour que l’atelier reçoive votre commande. Le message est déjà rédigé.'
                  : `Nous vous contactons sous 24 h sur WhatsApp pour confirmer la commande (${formatMAD(placed.totalMAD)}) et la livraison.`}
              </p>
              {placed.customerEmailed && (
                <p className="mt-2 font-inter text-sm text-tigmi-stone">Un récapitulatif a été envoyé à {values.email}.</p>
              )}

              <div className="mt-7 flex w-full max-w-sm flex-col gap-3">
                {placed.whatsappUrl && (
                  <a
                    href={placed.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-inter font-semibold transition-opacity hover:opacity-90 ${
                      placed.needsWhatsApp ? 'bg-[#25D366] text-white' : 'border border-[#25D366] text-[#128C4B]'
                    }`}
                  >
                    <MessageCircle size={18} aria-hidden />
                    {placed.needsWhatsApp ? 'Envoyer sur WhatsApp' : 'Écrire aussi sur WhatsApp'}
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-[#944C22] px-6 py-3 font-inter font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Continuer la visite
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 md:grid-cols-5">
              <form onSubmit={handleSubmit} noValidate className="space-y-4 md:col-span-3">
                <div className="grid grid-cols-2 gap-4">
                  {FIELDS.map((field) => (
                    <div key={field.name} className={field.half ? 'col-span-1' : 'col-span-2'}>
                      <label htmlFor={`${formId}-${field.name}`} className="mb-1 block font-inter text-sm font-semibold text-tigmi-dark">
                        {field.label} <span className="text-[#944C22]" aria-hidden>*</span>
                      </label>
                      <input
                        id={`${formId}-${field.name}`}
                        name={field.name}
                        type={field.type ?? 'text'}
                        autoComplete={field.autoComplete}
                        placeholder={field.placeholder}
                        value={values[field.name]}
                        onChange={handleChange}
                        onBlur={(e) => validateField(field.name, e.target.value)}
                        required
                        aria-invalid={!!errors[field.name]}
                        aria-describedby={errors[field.name] ? `${formId}-${field.name}-error` : undefined}
                        className={inputClass(field.name)}
                      />
                      {errors[field.name] && (
                        <p id={`${formId}-${field.name}-error`} className="mt-1 font-inter text-xs text-red-600">
                          {errors[field.name]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <label htmlFor={`${formId}-specialRequests`} className="mb-1 block font-inter text-sm font-semibold text-tigmi-dark">
                    Demandes particulières
                  </label>
                  <textarea
                    id={`${formId}-specialRequests`}
                    name="specialRequests"
                    value={values.specialRequests}
                    onChange={handleChange}
                    rows={3}
                    maxLength={1000}
                    placeholder="Dimensions sur mesure, délai souhaité, adresse de livraison…"
                    className={`${inputClass('specialRequests')} resize-none`}
                  />
                </div>

                {/* Honeypot: invisible to people and screen readers, filled by bots. */}
                <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Site web
                    <input tabIndex={-1} autoComplete="off" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
                  </label>
                </div>

                {formError && (
                  <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 font-inter text-sm text-red-700">
                    {formError}
                  </div>
                )}

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-[#944C22] px-6 py-3 font-inter font-medium text-[#944C22] transition-colors hover:bg-[#944C22]/5"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || cartItems.length === 0}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#944C22] px-6 py-3 font-inter font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    {isSubmitting && <Loader2 size={18} className="animate-spin" aria-hidden />}
                    {isSubmitting ? 'Envoi en cours…' : 'Envoyer ma commande'}
                  </button>
                </div>
              </form>

              <aside className="order-first h-fit rounded-xl border-2 border-tigmi-border bg-tigmi-sand p-4 md:order-last md:col-span-2" aria-label="Récapitulatif">
                <h3 className="mb-3 font-garamond text-xl font-semibold text-tigmi-dark">Récapitulatif</h3>
                <ul className="space-y-3">
                  {cartItems.map((item) => (
                    <li key={item.lineId} className="flex items-center gap-3">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white">
                        <Image src={item.product.images[0]} alt="" fill sizes="48px" className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1 font-inter text-sm">
                        <p className="truncate font-medium text-tigmi-dark">{item.product.name}</p>
                        <p className="text-xs text-tigmi-stone">
                          {item.color ? `${item.color} · ` : ''}× {item.quantity}
                        </p>
                      </div>
                      <span className="whitespace-nowrap font-inter text-sm font-semibold text-tigmi-dark">
                        {formatMAD(item.product.priceMAD * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex justify-between border-t-2 border-tigmi-border pt-3 font-inter">
                  <span className="font-semibold text-tigmi-dark">Total</span>
                  <span className="font-semibold text-[#C16C2F]">{formatMAD(totalMAD)}</span>
                </div>
                <p className="mt-3 font-inter text-xs leading-relaxed text-tigmi-stone">
                  Livraison et paiement (à la livraison ou par virement) confirmés avec vous avant toute expédition.
                </p>
              </aside>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
