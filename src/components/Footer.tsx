import Image from 'next/image'
import Link from 'next/link'
import { Instagram, Mail, Youtube } from 'lucide-react'
import { SITE } from '@/lib/site'

const IG_HREF = SITE.instagram.url

/** Outline Pinterest mark (Tabler Icons, MIT) to match the lucide stroke icons next to it. */
function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 20l4-9" />
      <path d="M10.7 14c.437 1.263 1.43 2 2.55 2 2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer
      id="footer"
      className="bg-[#231812] text-white"
    >
      <div className="mx-auto max-w-[100rem] px-3 py-12 sm:px-4 sm:py-14 lg:px-4 lg:py-16">
        <div className="grid grid-cols-2 gap-9 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 lg:col-span-3">
            <Image src="/tigmiwhite.svg" alt="TIGMI" width={122} height={76} className="h-[76px] w-auto" />
            <p className="mt-3 max-w-[39ch] font-inter text-[clamp(13px,0.83vw,16px)] leading-[1.55] text-white/95">
              Découvrez l&apos;élégance de l&apos;artisanat marocain. Des pièces d&apos;exception façonnées à la main pour sublimer votre quotidien.
            </p>
          </div>

          <nav className="lg:col-span-2" aria-label="Boutique">
            <h3 className="font-garamond text-[clamp(18px,1.08vw,22px)] font-semibold text-[#D9773E]">
              Boutique
            </h3>
            <ul className="mt-3 space-y-2 font-inter text-[clamp(13px,0.83vw,14px)] leading-none text-white">
              <li><Link href="/boutique?categorie=luminaire" className="transition-colors hover:text-[#D9773E]">Luminaires</Link></li>
              <li><Link href="/boutique?categorie=maroquinerie" className="transition-colors hover:text-[#D9773E]">Maroquinerie</Link></li>
              <li><Link href="/boutique?categorie=mobilier" className="transition-colors hover:text-[#D9773E]">Mobilier</Link></li>
              <li><Link href="/boutique?categorie=decoration" className="transition-colors hover:text-[#D9773E]">Décoration</Link></li>
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label="Héritage">
            <h3 className="font-garamond text-[clamp(18px,1.08vw,22px)] font-semibold text-[#D9773E]">
              Héritage
            </h3>
            <ul className="mt-3 space-y-3 font-inter text-[clamp(13px,0.83vw,14px)] leading-none text-white">
              <li><Link href="/#our-story" className="transition-colors hover:text-[#D9773E]">Notre Histoire</Link></li>
              <li><Link href="/#artisant" className="transition-colors hover:text-[#D9773E]">Le Savoir-faire</Link></li>
              <li><Link href="/#categories" className="transition-colors hover:text-[#D9773E]">Le Lookbook</Link></li>
              <li><Link href="/contact" className="transition-colors hover:text-[#D9773E]">Contact</Link></li>
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-1 lg:col-span-2">
            <h3 className="font-garamond text-[clamp(18px,1.08vw,22px)] font-semibold text-[#D9773E]">
              Rejoignez l&apos;univers
            </h3>
            <p className="mt-3 max-w-[30ch] font-inter text-[clamp(13px,0.83vw,14px)] leading-[1.45] text-white">
              Inscrivez-vous pour recevoir nos inspirations et nos nouvelles collections en avant-première.
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <h3 className="font-garamond text-[clamp(18px,1.08vw,22px)] font-semibold text-[#D9773E]">
              l&apos;Univers TIGMI
            </h3>
            <p className="mt-3 max-w-[31ch] font-inter text-[clamp(13px,0.83vw,14px)] leading-[1.45] text-white">
              L&apos;artisanat qui raconte une histoire, directement dans votre boîte mail
            </p>

            <form className="mt-6" action="#" method="post">
              <label htmlFor="footer-email" className="sr-only">
                Adresse e-mail
              </label>
              <div className="flex items-center gap-2 border-b border-white/80 pb-2">
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Votre adresse mail d'exception"
                  className="min-w-0 flex-1 bg-transparent font-inter text-[clamp(13px,0.83vw,14px)] text-white placeholder:text-white/65 outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 text-white transition-opacity hover:opacity-80"
                  aria-label={"S'inscrire à la newsletter"}
                >
                  <Mail size={20} strokeWidth={1.6} />
                </button>
              </div>
            </form>

            <div className="mt-9 flex justify-start gap-6 text-white lg:justify-end">
              <a href={IG_HREF} target="_blank" rel="noopener noreferrer" aria-label="Instagram TIGMI" className="transition-colors hover:text-[#D9773E]">
                <Instagram size={20} strokeWidth={1.8} />
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest TIGMI" className="transition-colors hover:text-[#D9773E]">
                <PinterestIcon className="h-5 w-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube TIGMI" className="transition-colors hover:text-[#D9773E]">
                <Youtube size={20} strokeWidth={1.8} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#7A5B49] pt-6">
          <p className="text-right font-inter text-[11px] text-white/90 sm:text-xs">
            Copyright © 2026 • TIGMI
          </p>
        </div>
      </div>
    </footer>
  )
}
