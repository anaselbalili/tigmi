import Image from 'next/image'
import { Play } from 'lucide-react'

const IG_URL = 'https://instagram.com/TIGMI_space'

export function InstagramSection() {
  return (
    <section id="instagram" className="bg-transparent py-20 md:py-24">
      <div className="mx-auto max-w-[100rem] px-3 sm:px-4 lg:px-4">
        <div className="mb-6 grid grid-cols-1 items-center gap-4 md:grid-cols-3">
          <div className="flex items-center gap-3">
            <Image src="/logo.svg" alt="TIGMI" width={80} height={80} className="rounded-full" />
            <div>
              <p className="font-inter text-xl font-semibold text-[#2D211D]">@TIGMI_space</p>
              <p className="font-inter text-sm text-[#6A5448]">Live from the workshop - Rabat, Morocco</p>
            </div>
          </div>
          <a
            href={IG_URL}
            target="_blank"
            rel="noreferrer"
            className="justify-self-start rounded-full bg-black px-6 py-2 font-inter text-base font-medium text-white hover:opacity-90 md:justify-self-center"
          >
            S&apos;abonner
          </a>
          <div className="hidden md:block" />
        </div>

        {/* Four columns on md+: reel | igimage+website stacked | prodig | bowls reel */}
        <div className="flex flex-col gap-4 md:grid md:min-h-[min(520px,72vw)] md:grid-cols-4 md:grid-rows-2 md:gap-4 md:items-stretch">
          <a
            href={IG_URL}
            target="_blank"
            rel="noreferrer"
            className="group relative min-h-60 overflow-hidden rounded-2xl md:col-span-1 md:row-span-2 md:min-h-0 md:h-full"
          >
            <Image
              src="/maroquinerie.svg"
              alt="Instagram reel TIGMI"
              fill
              className="object-cover blur-[2.2px] transition duration-300 group-hover:scale-[1.03] group-hover:blur-[0.5px]"
              sizes="(min-width: 768px) 24vw, 100vw"
              priority
            />
            <div className="absolute inset-0 bg-black/45" />
            <div className="absolute right-3 top-3 rounded-full bg-black/45 p-2 text-white">
              <Play size={16} fill="currentColor" />
            </div>
            <div className="absolute bottom-4 left-4 text-white">
              <p className="font-inter text-sm opacity-90">Instagram Reel</p>
              <p className="font-cormorant-force text-5xl leading-none">Regarder le Reel</p>
            </div>
          </a>

          <div className="flex min-h-70 flex-col gap-4 md:col-span-1 md:row-span-2 md:min-h-0 md:h-full">
            <article className="relative min-h-40 flex-1 overflow-hidden rounded-2xl md:min-h-0">
              <Image
                src="/igimage.svg"
                alt="Instagram post TIGMI"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 24vw, 100vw"
              />
            </article>
            <article className="relative min-h-40 flex-1 overflow-hidden rounded-2xl md:min-h-0">
              <Image
                src="/website.png"
                alt="Instagram post website TIGMI"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 24vw, 100vw"
              />
            </article>
          </div>

          <article className="relative min-h-70 overflow-hidden rounded-2xl md:col-span-1 md:row-span-2 md:min-h-0 md:h-full">
            <Image
              src="/prodig.svg"
              alt="Instagram post TIGMI products"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 24vw, 100vw"
            />
          </article>

          <article className="relative min-h-70 overflow-hidden rounded-2xl md:col-span-1 md:row-span-2 md:min-h-0 md:h-full">
            <Image
              src="/product3.svg"
              alt="Instagram post artisan bowls"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 24vw, 100vw"
            />
            <div className="absolute right-3 top-3 rounded-full bg-black/45 p-2 text-white">
              <Play size={16} fill="currentColor" />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
