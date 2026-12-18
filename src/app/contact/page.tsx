import type { Metadata } from 'next'
import Link from 'next/link'
import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react'
import { SITE } from '@/lib/site'
import { FadeUpHero } from '@/components/Reveal'
import { ContactForm } from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description: "Une question sur une pièce, une commande sur mesure ? Écrivez à l'atelier TIGMI.",
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  const channels = [
    SITE.whatsapp && {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: `+${SITE.whatsapp}`,
      href: `https://wa.me/${SITE.whatsapp}`,
      note: 'Réponse rapide, du lundi au samedi',
    },
    SITE.email && {
      icon: Mail,
      label: 'E-mail',
      value: SITE.email,
      href: `mailto:${SITE.email}`,
      note: 'Pour les commandes sur mesure et les professionnels',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: SITE.instagram.handle,
      href: SITE.instagram.url,
      note: "Les coulisses de l'atelier et les nouveautés",
    },
  ].filter((c) => !!c)

  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <h1 className="text-center font-cormorant-force text-4xl font-semibold text-[#582913] md:text-6xl">
          Contactez l&apos;atelier
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center font-inter text-base leading-relaxed text-[#3E2B22] md:text-lg">
          Une question sur une pièce, une couleur, une dimension sur mesure ou le suivi d&apos;une commande ? Notre
          équipe vous répond avec plaisir.
        </p>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[1fr_1.35fr] lg:gap-10">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {channels.map(({ icon: Icon, label, value, href, note }, index) => (
              <li key={label}>
                <FadeUpHero delay={index * 0.08} className="h-full">
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex h-full items-start gap-4 rounded-2xl border border-[#E6B79C] bg-white/90 p-6 transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#944C22]"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#944C22] text-white">
                      <Icon size={22} aria-hidden />
                    </span>
                    <span>
                      <span className="block font-cormorant-force text-2xl font-semibold text-[#2D211D]">{label}</span>
                      <span className="block font-inter text-[#944C22]">{value}</span>
                      <span className="mt-1 block font-inter text-sm text-[#7A5C4A]">{note}</span>
                    </span>
                  </a>
                </FadeUpHero>
              </li>
            ))}
            <li>
              <FadeUpHero delay={channels.length * 0.08} className="h-full">
                <div className="flex h-full items-start gap-4 rounded-2xl border border-[#E6B79C] bg-white/90 p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#668C8A] text-white">
                    <MapPin size={22} aria-hidden />
                  </span>
                  <span>
                    <span className="block font-cormorant-force text-2xl font-semibold text-[#2D211D]">
                      L&apos;atelier
                    </span>
                    <span className="block font-inter text-[#3E2B22]">{SITE.workshop}</span>
                    <span className="mt-1 block font-inter text-sm text-[#7A5C4A]">
                      Livraison partout au Maroc et à l&apos;international
                    </span>
                  </span>
                </div>
              </FadeUpHero>
            </li>
          </ul>
          <FadeUpHero delay={0.12}>
            <ContactForm />
          </FadeUpHero>
        </div>

        <p className="mt-10 text-center font-inter text-sm text-[#7A5C4A]">
          Envie de commander directement ?{' '}
          <Link href="/boutique" className="font-medium text-[#944C22] underline-offset-4 hover:underline">
            Parcourez la boutique
          </Link>
        </p>
      </div>
    </section>
  )
}
