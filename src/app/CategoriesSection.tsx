import Image from 'next/image'
import { FadeUp, ScaleFade } from '@/components/Reveal'

const categories = [
  {
    title: "L'Assise\nMajestueuse",
    label: 'MOBILER',
    image: '/mobiler.svg',
  },
  {
    title: 'Guéridon\nAzur',
    label: 'DÉCORATION',
    image: '/decoration.svg',
  },
  {
    title: 'Lanterne\nÉclat Aura',
    label: 'LUMINAIRE',
    image: '/luminaire.svg',
  },
  {
    title: 'Besace\nHéritage',
    label: 'MAROQUINERIE',
    image: '/maroquinerie.svg',
  },
]

export function CategoriesSection() {
  return (
    <section id="categories" className="bg-transparent py-32 md:py-40">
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

        <div className="grid grid-cols-1 justify-items-center gap-5 md:grid-cols-4">
          {categories.map((category, index) => (
            <ScaleFade key={category.label} delay={index * 0.06}>
            <article
              className="group relative h-[704px] w-[368px] overflow-hidden rounded-[18px] shadow-sm"
            >
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(min-width: 768px) 25vw, 100vw"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-black/95 via-black/55 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <h3 className="whitespace-pre-line font-garamond text-4xl font-semibold leading-[0.98] text-white md:text-5xl">
                  {category.title}
                </h3>
                <p className="mt-1 font-inter text-sm font-semibold tracking-[0.14em] text-[#D46D3A]">
                  {category.label}
                </p>
              </div>
            </article>
            </ScaleFade>
          ))}
        </div>
      </div>
    </section>
  )
}
