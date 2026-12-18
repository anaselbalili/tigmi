import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FadeUp, ImageReveal } from '@/components/Reveal'

const categories = [
  {
    category: 'mobilier',
    title: "L'Assise\nMajestueuse",
    label: 'MOBILIER',
    image: '/mobiler.webp',
  },
  {
    category: 'decoration',
    title: 'Guéridon\nAzur',
    label: 'DÉCORATION',
    image: '/decoration.webp',
  },
  {
    category: 'luminaire',
    title: 'Lanterne\nÉclat Aura',
    label: 'LUMINAIRE',
    image: '/luminaire.webp',
  },
  {
    category: 'maroquinerie',
    title: 'Besace\nHéritage',
    label: 'MAROQUINERIE',
    image: '/maroquinerie.webp',
  },
]

export function CategoriesSection() {
  return (
    <section id="categories" className="bg-transparent py-20 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[100rem] px-3 sm:px-4 lg:px-4">
        <FadeUp className="mb-8 text-center md:mb-10">
          <p
            className="text-xl font-light md:text-2xl"
            style={{
              fontFamily: '"Myriad Pro", "MyriadPro-Regular", var(--font-inter), sans-serif',
              color: '#944C22',
            }}
          >
            Lookbook exclusif
          </p>
          <h2
            className="font-cormorant-force mt-5 text-3xl font-bold text-black md:mt-6 md:text-5xl"
            style={{
              fontWeight: 600,
            }}
          >
            L&apos;Univers TIGMI
          </h2>
        </FadeUp>

        <div className="mx-auto grid max-w-[1560px] grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {categories.map((category, index) => (
            <ImageReveal key={category.label} delay={index * 0.09} radius={18} className="w-full">
            <Link
              href={`/boutique?categorie=${category.category}`}
              className="group relative block aspect-[368/704] max-h-[704px] w-full overflow-hidden rounded-[18px] shadow-sm transition-shadow hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#944C22] focus-visible:ring-offset-2"
            >
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src={category.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-black/95 via-black/55 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-4 md:p-5 md:group-hover:-translate-y-8">
                <h3 className="whitespace-pre-line font-garamond text-2xl font-semibold leading-[0.98] text-white sm:text-4xl xl:text-5xl">
                  {category.title}
                </h3>
                <p className="mt-1 font-inter text-xs font-semibold tracking-[0.12em] sm:text-sm text-[#D46D3A]">
                  {category.label}
                </p>
                <span className="absolute bottom-0 left-3 hidden translate-y-full items-center gap-1.5 pt-2 font-inter text-sm font-medium text-white opacity-0 transition-opacity duration-500 sm:left-4 md:left-5 md:inline-flex md:group-hover:opacity-100" aria-hidden>
                  Découvrir la collection <ArrowRight size={15} />
                </span>
              </div>
            </Link>
            </ImageReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
