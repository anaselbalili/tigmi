import Image from 'next/image'
import Link from 'next/link'
import { Instagram, Mail, Youtube } from 'lucide-react'

const IG_HREF = 'https://instagram.com/TIGMI_space'

function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 0a12 12 0 0 0-4.37 23.17c-.1-.94-.2-2.38.04-3.4l1.5-6.35s-.38-.76-.38-1.88c0-1.76 1.03-3.07 2.32-3.07 1.09 0 1.62.82 1.62 1.8 0 1.1-.7 2.74-1.06 4.26-.3 1.27.64 2.31 1.9 2.31 2.28 0 4.03-2.4 4.03-5.86 0-3.06-2.2-5.2-5.34-5.2-3.64 0-5.78 2.73-5.78 5.55 0 1.1.42 2.28 1.95 2.68.21.09.4.01.46-.23.04-.15.14-.53.18-.68.06-.23.03-.31-.13-.51-.39-.46-.64-1.05-.64-1.9 0-2.44 1.83-4.62 4.78-4.62 2.48 0 3.72 1.51 3.72 3.52 0 2.65-1.17 4.85-2.91 4.85-.96 0-1.68-.79-1.45-1.76.28-1.16.82-2.41.82-3.25 0-.75-.4-1.38-1.23-1.38-.98 0-1.76 1.01-1.76 2.37 0 .86.29 1.45.29 1.45l-1.15 4.87c-.17.73-.15 1.62-.14 2.28A12 12 0 1 0 12 0z" />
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
          <div className="col-span-2 lg:col-span-4">
            <Image src="/tigmiwhite.svg" alt="TIGMI" width={122} height={76} className="h-[76px] w-auto" />
            <p className="mt-3 max-w-[39ch] font-inter text-[clamp(13px,0.83vw,16px)] leading-[1.55] text-white/95">
              Découvrez l&apos;élégance de l&apos;artisanat marocain. Des pièces d&apos;exception façonnées à la main pour sublimer votre quotidien.
            </p>
          </div>

          <nav className="lg:col-span-1" aria-label="Boutique">
            <h3 className="font-garamond text-[clamp(18px,1.08vw,22px)] font-semibold text-[#D9773E]">
              Boutique
            </h3>
            <ul className="mt-3 space-y-2 font-inter text-[clamp(13px,0.83vw,14px)] leading-none text-white">
              <li><Link href="/#categories" className="transition-colors hover:text-[#D9773E]">Luminaires</Link></li>
              <li><Link href="/#categories" className="transition-colors hover:text-[#D9773E]">Maroquinerie</Link></li>
              <li><Link href="/#categories" className="transition-colors hover:text-[#D9773E]">Mobilier</Link></li>
              <li><Link href="/#categories" className="transition-colors hover:text-[#D9773E]">Art de la table</Link></li>
            </ul>
          </nav>

          <nav className="lg:col-span-1" aria-label="Héritage">
            <h3 className="font-garamond text-[clamp(18px,1.08vw,22px)] font-semibold text-[#D9773E]">
              Héritage
            </h3>
            <ul className="mt-3 space-y-3 font-inter text-[clamp(13px,0.83vw,14px)] leading-none text-white">
              <li><Link href="/#our-story" className="transition-colors hover:text-[#D9773E]">Notre Histoire</Link></li>
              <li><Link href="/#artisant" className="transition-colors hover:text-[#D9773E]">Le Savoir-faire</Link></li>
              <li><Link href="/#heritage-collection" className="transition-colors hover:text-[#D9773E]">Le Lookbook</Link></li>
              <li><Link href="/#footer" className="transition-colors hover:text-[#D9773E]">Contact</Link></li>
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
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
