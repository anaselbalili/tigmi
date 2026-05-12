import Image from 'next/image'
import { Play } from 'lucide-react'

const IG_URL = 'https://instagram.com/TIGMI_space'

/** Fixed side tiles 323px wide; stack column grows to fill row (aligns with section width). */
const IG_FIXED_TILE_SIZES = '(min-width: 768px) 323px, 100vw'
const IG_STACK_IMAGE_SIZES = '(min-width: 768px) min(50vw, 900px), 100vw'

const igFixedTileClass =
  'md:h-[596px] md:w-[323px] md:min-h-0 md:max-w-none md:shrink-0'

const igStackColumnClass =
  'w-full md:h-[596px] md:min-h-0 md:min-w-0 md:flex-1 md:max-w-none'

export function InstagramSection() {
  return (
    <section id="instagram" className="bg-transparent py-20 md:py-24">
      <div className="mx-auto max-w-[100rem] px-3 sm:px-4 lg:px-4">
        <div className="mb-6 grid grid-cols-1 items-center gap-4 md:grid-cols-3">
          <div className="flex items-center gap-3">
            <Image src="/igavatar.spng" alt="TIGMI" width={80} height={80} className="rounded-full" />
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

        {/* md+: three fixed 323×596 tiles + middle stack flexes to full remaining width */}
        <div className="flex flex-col gap-4 md:w-full md:flex-row md:flex-nowrap md:gap-4">
          <a
            href={IG_URL}
            target="_blank"
            rel="noreferrer"
            className={`group relative min-h-60 overflow-hidden rounded-2xl ${igFixedTileClass}`}
          >
            <Image
              src="/maroquinerie.svg"
              alt="Instagram reel TIGMI"
              fill
              className="object-cover blur-[2.2px] transition duration-300 group-hover:scale-[1.03] group-hover:blur-[0.5px]"
              sizes={IG_FIXED_TILE_SIZES}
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

          <div className={`flex min-h-70 flex-col gap-4 ${igStackColumnClass}`}>
            <article className="relative min-h-40 flex-1 overflow-hidden rounded-2xl md:min-h-0">
              <Image
                src="/igimage.svg"
                alt="Instagram post TIGMI"
                fill
                className="object-cover"
                sizes={IG_STACK_IMAGE_SIZES}
              />
            </article>
            <article className="relative min-h-40 flex-1 overflow-hidden rounded-2xl md:min-h-0">
              <Image
                src="/website.png"
                alt="Instagram post website TIGMI"
                fill
                className="object-cover"
                sizes={IG_STACK_IMAGE_SIZES}
              />
            </article>
          </div>

          <article className={`relative min-h-70 overflow-hidden rounded-2xl ${igFixedTileClass}`}>
            <Image
              src="/prodig.svg"
              alt="Instagram post TIGMI products"
              fill
              className="object-cover"
              sizes={IG_FIXED_TILE_SIZES}
            />
          </article>

          <article className={`relative min-h-70 overflow-hidden rounded-2xl ${igFixedTileClass}`}>
            <Image
              src="/home2.svg"
              alt="Instagram post artisan bowls"
              fill
              className="object-cover"
              sizes={IG_FIXED_TILE_SIZES}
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
