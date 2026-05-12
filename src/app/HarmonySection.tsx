import Image from 'next/image'
import { FadeUp } from '@/components/Reveal'

export function HarmonySection() {
  return (
    <section id="section-harmonie" className="bg-transparent py-0">
      <FadeUp>
        <Image
          src="/sectionharmonie.svg"
          alt="Section harmonie"
          width={1920}
          height={811}
          className="h-auto w-full"
          sizes="100vw"
          priority={false}
        />
      </FadeUp>
    </section>
  )
}
