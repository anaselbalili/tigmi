'use client'

import { useActionState } from 'react'
import { login } from './actions'

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null)
  return (
    <form action={action} className="mx-auto mt-8 max-w-sm space-y-4 rounded-2xl border border-[#E6B79C] bg-white/90 p-6">
      <label className="block font-inter text-sm font-semibold text-tigmi-dark">
        Mot de passe
        <input
          type="password"
          name="password"
          required
          autoComplete="current-password"
          className="mt-1.5 w-full rounded-xl border-2 border-tigmi-border bg-white px-3.5 py-3 font-normal outline-none focus:border-[#944C22]"
        />
      </label>
      {error && <p role="alert" className="font-inter text-sm text-red-700">{error}</p>}
      <button disabled={pending} className="w-full rounded-full bg-[#944C22] py-3 font-inter font-medium text-white hover:opacity-90 disabled:opacity-60">
        {pending ? 'Connexion…' : 'Se connecter'}
      </button>
    </form>
  )
}
