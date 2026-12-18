'use client'

import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Loader2, Send } from 'lucide-react'
import { CONTACT_SUBJECTS, contactSchema, type ContactMessage } from '@/lib/contact'

type Field = keyof ContactMessage
type Values = Record<Field, string>
type Status = { kind: 'idle' | 'sending' | 'done' } | { kind: 'error'; message: string }

const EMPTY: Values = { name: '', email: '', subject: CONTACT_SUBJECTS[0], message: '' }
const ease = [0.22, 1, 0.36, 1] as const

/** Contact form (POST /api/contact), validated on blur and on submit with the same schema as the server. */
export function ContactForm() {
  const formId = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [honeypot, setHoneypot] = useState('')

  const validateField = (name: Field, value: string) => {
    const result = contactSchema.shape[name].safeParse(value)
    setErrors((prev) => ({ ...prev, [name]: result.success ? undefined : result.error.issues[0]?.message }))
  }

  const update = (name: Field) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) validateField(name, value)
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    const parsed = contactSchema.safeParse(values)
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {}
      for (const issue of parsed.error.issues) next[issue.path[0] as Field] ??= issue.message
      setErrors(next)
      const first = parsed.error.issues[0]?.path[0]
      formRef.current?.querySelector<HTMLElement>(`[name="${String(first)}"]`)?.focus()
      return
    }

    setStatus({ kind: 'sending' })
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...parsed.data, website: honeypot }),
      })
      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string; fieldErrors?: Record<string, string> }
      if (response.ok && data.ok) {
        setStatus({ kind: 'done' })
        setValues(EMPTY)
        return
      }
      if (data.fieldErrors) setErrors(data.fieldErrors as Partial<Record<Field, string>>)
      setStatus({ kind: 'error', message: data.message || 'Envoi impossible pour le moment.' })
    } catch {
      setStatus({ kind: 'error', message: 'Connexion impossible. Vérifiez votre réseau et réessayez.' })
    }
  }

  const inputClass = (name: Field) =>
    `w-full rounded-xl border-2 bg-white px-3.5 py-3 font-inter text-[15px] text-[#2D211D] outline-none transition-[border-color,box-shadow] duration-300 focus:border-[#944C22] focus:shadow-[0_0_0_4px_rgba(148,76,34,0.12)] ${
      errors[name] ? 'border-red-400' : 'border-tigmi-border'
    }`

  const errorText = (name: Field) => (
    <AnimatePresence initial={false}>
      {errors[name] && (
        <motion.p
          id={`${formId}-${name}-error`}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25, ease }}
          className="mt-1 overflow-hidden font-inter text-xs text-red-600"
        >
          {errors[name]}
        </motion.p>
      )}
    </AnimatePresence>
  )

  const fieldProps = (name: Field) => ({
    id: `${formId}-${name}`,
    name,
    value: values[name],
    onChange: update(name),
    onBlur: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => validateField(name, event.target.value),
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${formId}-${name}-error` : undefined,
    className: inputClass(name),
  })

  const label = (name: Field, text: string) => (
    <label htmlFor={`${formId}-${name}`} className="mb-1.5 block font-inter text-sm font-semibold text-tigmi-dark">
      {text} <span className="text-[#944C22]" aria-hidden>*</span>
    </label>
  )

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#E6B79C] bg-white/90 p-5 shadow-sm sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status.kind === 'done' ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease }}
            className="flex min-h-[380px] flex-col items-center justify-center text-center"
            role="status"
          >
            <motion.span
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-[#668C8A] text-white"
            >
              <Check size={30} aria-hidden />
            </motion.span>
            <h2 className="mt-5 font-cormorant-force text-3xl font-semibold text-[#582913]">Message envoyé</h2>
            <p className="mt-2 max-w-sm font-inter text-[15px] leading-relaxed text-[#3E2B22]">
              Merci ! L&apos;atelier vous répond par e-mail, en général sous 24 à 48 heures ouvrées.
            </p>
            <button
              type="button"
              onClick={() => setStatus({ kind: 'idle' })}
              className="mt-6 rounded-full border border-[#944C22] px-6 py-2.5 font-inter text-sm font-medium text-[#944C22] transition-colors hover:bg-[#944C22] hover:text-white"
            >
              Écrire un autre message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease }}
            className="space-y-4"
            aria-labelledby={`${formId}-title`}
          >
            <div>
              <h2 id={`${formId}-title`} className="font-cormorant-force text-3xl font-semibold text-[#582913]">
                Écrivez-nous
              </h2>
              <p className="mt-1 font-inter text-sm text-[#5A4134]">Tous les champs sont obligatoires.</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                {label('name', 'Nom complet')}
                <input type="text" autoComplete="name" {...fieldProps('name')} />
                {errorText('name')}
              </div>
              <div>
                {label('email', 'E-mail')}
                <input type="email" autoComplete="email" inputMode="email" {...fieldProps('email')} />
                {errorText('email')}
              </div>
            </div>

            <div>
              {label('subject', 'Sujet')}
              <select {...fieldProps('subject')}>
                {CONTACT_SUBJECTS.map((subject) => (
                  <option key={subject}>{subject}</option>
                ))}
              </select>
              {errorText('subject')}
            </div>

            <div>
              {label('message', 'Message')}
              <textarea rows={5} placeholder="La pièce qui vous intéresse, les dimensions souhaitées, votre ville…" {...fieldProps('message')} />
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">{errorText('message')}</div>
                <span className="mt-1 font-inter text-xs tabular-nums text-[#7A5C4A]">{values.message.length} / 2000</span>
              </div>
            </div>

            {/* Honeypot: hidden from people, filled in by bots. */}
            <div className="hidden" aria-hidden>
              <label>
                Site web
                <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} name="website" />
              </label>
            </div>

            <AnimatePresence initial={false}>
              {status.kind === 'error' && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-xl bg-red-50 px-4 py-3 font-inter text-sm text-red-700"
                  role="alert"
                >
                  {status.message}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={status.kind === 'sending'}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#944C22] px-6 py-3.5 font-inter text-base font-medium text-white transition-[opacity,box-shadow] hover:shadow-lg disabled:opacity-70 sm:w-auto"
            >
              {status.kind === 'sending' ? (
                <>
                  <Loader2 size={18} className="animate-spin" aria-hidden /> Envoi…
                </>
              ) : (
                <>
                  Envoyer le message
                  <Send size={17} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" aria-hidden />
                </>
              )}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
