import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page introuvable',
}

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center py-20">
      <div className="mx-auto max-w-xl px-4 text-center">
        <p className="font-playfair text-7xl font-bold text-[#944C22]/30 md:text-8xl">404</p>
        <h1 className="mt-4 font-cormorant-force text-4xl font-semibold text-[#582913] md:text-5xl">
          Cette pièce s&apos;est égarée
        </h1>
        <p className="mt-4 font-inter text-[#3E2B22]">
          La page que vous cherchez n&apos;existe pas ou a été déplacée.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="rounded-full bg-[#944C22] px-8 py-3 font-inter font-medium text-white hover:opacity-90">
            Retour à l&apos;accueil
          </Link>
          <Link
            href="/boutique"
            className="rounded-full border border-[#944C22] px-8 py-3 font-inter font-medium text-[#944C22] transition-colors hover:bg-[#944C22] hover:text-white"
          >
            Voir la boutique
          </Link>
        </div>
      </div>
    </section>
  )
}
