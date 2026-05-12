import Image from 'next/image'
import { Play } from 'lucide-react'

const IG_URL = 'https://instagram.com/TIGMI_space'

export function InstagramSection() {
  return (
    <section id="instagram" className="bg-transparent py-20 md:py-24">
      <div className="mx-auto max-w-[100rem] px-3 sm:px-4 lg:px-4">
        <div className="mb-6 grid grid-cols-1 items-center gap-4 md:grid-cols-3">
          <div className="flex items-center gap-3">
            <Image src="/logo.svg" alt="TIGMI" width={890} height={60} className="rounded-full" />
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

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:grid-rows-2">
          <a
            href={IG_URL}
            target="_blank"
            rel="noreferrer"
            className="group relative overflow-hidden rounded-2xl md:col-span-4 md:row-span-2 md:min-h-[430px]"
          >
            <Image
              src="/home2.svg"
              alt="Instagram reel TIGMI"
              fill
              className="object-cover blur-[2.2px] transition duration-300 group-hover:scale-[1.03] group-hover:blur-[0.5px]"
              sizes="25vw"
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

          <article className="relative overflow-hidden rounded-2xl md:col-span-3 md:min-h-[228px]">
            <Image src="/prodig.svg" alt="Instagram post TIGMI products" fill className="object-cover" sizes="50vw" />
          </article>

          <article className="relative overflow-hidden rounded-2xl md:col-span-3 md:row-span-2 md:min-h-[430px]">
            <Image src="/product1.svg" alt="Instagram post assise" fill className="object-cover" sizes="25vw" />
            <div className="absolute inset-0 bg-black/25" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="font-cormorant-force text-4xl leading-[0.9]">L&apos;Assise Imperiale</p>
              <p className="mt-1 font-inter text-sm">Signez votre interieur d&apos;un heritage d&apos;exception</p>
            </div>
          </article>

          <article className="relative overflow-hidden rounded-2xl md:col-span-3 md:min-h-[228px]">
            <Image src="/website.svg" alt="Instagram post website TIGMI" fill className="object-cover" sizes="50vw" />
          </article>

          <article className="relative overflow-hidden rounded-2xl md:col-span-2 md:row-span-2 md:min-h-[470px]">
            <Image src="/product3.svg" alt="Instagram post maroquinerie" fill className="object-cover" sizes="25vw" />
            <div className="absolute right-3 top-3 rounded-full bg-black/45 p-2 text-white">
              <Play size={16} fill="currentColor" />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
