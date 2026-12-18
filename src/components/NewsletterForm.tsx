'use client'

import { useState } from 'react'
import { Check, Loader2, Mail } from 'lucide-react'
import { z } from '@/lib/zod'

type Status = { kind: 'idle' | 'sending' } | { kind: 'done' } | { kind: 'error'; message: string }

const emailSchema = z.email('Adresse e-mail invalide.')

/** Footer newsletter sign-up (POST /api/newsletter). */
export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const check = emailSchema.safeParse(email.trim())
    if (!check.success) return setStatus({ kind: 'error', message: 'Adresse e-mail invalide.' })
    setStatus({ kind: 'sending' })
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: check.data, website }),
      })
      const data = (await response.json().catch(() => null)) as { ok: boolean; message?: string } | null
      if (!data?.ok) throw new Error(data?.message)
      setStatus({ kind: 'done' })
      setEmail('')
    } catch (error) {
      setStatus({ kind: 'error', message: (error as Error).message || 'Inscription impossible pour le moment. Réessayez plus tard.' })
    }
  }

  if (status.kind === 'done') {
    return (
      <p className="mt-6 flex items-center gap-2 border-b border-white/30 pb-2 font-inter text-sm text-white" role="status">
        <Check size={18} className="text-[#D9773E]" aria-hidden /> Merci ! Vous recevrez nos prochaines nouveautés.
      </p>
    )
  }

  return (
    <form className="mt-6" onSubmit={onSubmit} noValidate>
      <label htmlFor="footer-email" className="sr-only">
        Adresse e-mail
      </label>
      <div className="flex items-center gap-2 border-b border-white/80 pb-2 transition-colors focus-within:border-[#D9773E]">
        <input
          id="footer-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status.kind === 'error') setStatus({ kind: 'idle' })
          }}
          placeholder="Votre adresse mail d'exception"
          aria-invalid={status.kind === 'error'}
          aria-describedby={status.kind === 'error' ? 'footer-email-error' : undefined}
          className="min-w-0 flex-1 bg-transparent font-inter text-[clamp(13px,0.83vw,14px)] text-white placeholder:text-white/65 outline-none"
        />
        <button
          type="submit"
          disabled={status.kind === 'sending'}
          className="shrink-0 text-white transition-opacity hover:opacity-80 disabled:opacity-50"
          aria-label="S'inscrire à la newsletter"
        >
          {status.kind === 'sending' ? <Loader2 size={20} className="animate-spin" /> : <Mail size={20} strokeWidth={1.6} />}
        </button>
      </div>
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input tabIndex={-1} autoComplete="off" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      {status.kind === 'error' && (
        <p id="footer-email-error" role="alert" className="mt-2 font-inter text-xs text-[#F0A77A]">
          {status.message}
        </p>
      )}
    </form>
  )
}
