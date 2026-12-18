import Image from 'next/image'
import Link from 'next/link'
import { FadeUp } from '@/components/Reveal'

type Material = {
  title: string
  caption: string
  image: string
  alt: string
  href: string
  /** Image box inside the circle, in % of the circle (matches the Figma layout). */
  box: { width: string; height: string }
}

const MATERIALS: Material[] = [
  {
    title: 'Éclat Artisanal',
    caption: 'Lumière et géométrie en cuivre.',
    image: '/harmonie/lanterne.webp',
    alt: 'Lanterne marocaine en cuivre ciselé',
    href: '/produits/lanterne-eclat-aura',
    box: { width: '30%', height: '72%' },
  },
  {
    title: 'Assise Signature',
    caption: 'Le confort du cuir gravé main.',
    image: '/harmonie/pouf.webp',
    alt: 'Pouf en cuir gravé sur pied en bois sculpté',
    href: '/produits/assise-signature',
    box: { width: '53%', height: '67%' },
  },
  {
    title: 'Structure Naturelle',
    caption: 'La chaleur du bois en lignes épurées.',
    image: '/harmonie/table.webp',
    alt: 'Table basse ronde en cuivre martelé et bois',
    href: '/boutique?categorie=mobilier',
    box: { width: '73%', height: '70%' },
  },
  {
    title: 'Héritage Porté',
    caption: 'Maroquinerie fine et authentique.',
    image: '/harmonie/besace.webp',
    alt: 'Besace en cuir bleu canard',
    href: '/produits/besace-heritage',
    box: { width: '65%', height: '50%' },
  },
]

export function HarmonySection() {
  return (
    <section
      id="section-harmonie"
      aria-labelledby="harmonie-title"
      className="bg-linear-to-b from-[#FAF8F5] to-[#F5EFE8]/90 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[100rem] px-4 lg:px-6">
        <FadeUp className="mx-auto max-w-4xl text-center">
          <h2
            id="harmonie-title"
            className="font-cormorant-force text-4xl font-semibold leading-tight text-[#582913] md:text-[56px]"
          >
            L&apos;Harmonie <span className="text-[#944C22]">des Matières</span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-inter text-base leading-relaxed text-[#242424]/85 md:text-lg">
            Chez TIGMI, nous fusionnons le savoir-faire ancestral avec une esthétique épurée pour créer
            des objets qui apportent une identité unique à votre intérieur. Chaque pièce est une
            célébration de la culture marocaine revisitée pour le monde moderne.
          </p>
        </FadeUp>

        <ul className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 md:mt-20 lg:grid-cols-4 lg:gap-x-10">
          {MATERIALS.map((item, index) => (
            <li key={item.title}>
              <FadeUp delay={index * 0.08}>
                <Link
                  href={item.href}
                  className="group flex flex-col items-center text-center focus-visible:outline-none"
                >
                  <div className="relative aspect-square w-full max-w-[300px] rounded-full border border-[#8E8E8E]/70 bg-linear-to-r from-[#F3F1F2]/70 to-[#E6E5E5]/70 transition-all duration-500 group-hover:border-[#944C22] group-hover:shadow-[0_18px_40px_-18px_rgba(88,41,19,0.45)] group-focus-visible:ring-2 group-focus-visible:ring-[#944C22] group-focus-visible:ring-offset-4">
                    <div
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 ease-out group-hover:scale-110"
                      style={item.box}
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 1024px) 220px, 40vw"
                        className="object-contain mix-blend-multiply"
                      />
                    </div>
                  </div>
                  <h3 className="mt-6 font-playfair text-xl font-medium text-[#668C8A] transition-colors group-hover:text-[#944C22] md:text-[28px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-inter text-sm text-[#242424]/80 md:text-base">{item.caption}</p>
                </Link>
              </FadeUp>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
