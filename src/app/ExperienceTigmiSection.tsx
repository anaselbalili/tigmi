import Image from 'next/image'
import { FadeUp } from '@/components/Reveal'

export function ExperienceTigmiSection() {
  return (
    <section id="experience-tigmi" className="bg-transparent py-0">
      <FadeUp>
        <Image
          src="/experiencetigmi.svg"
          alt="Experience Tigmi"
          width={1920}
          height={695}
          className="h-auto w-full"
          sizes="100vw"
          priority={false}
        />
      </FadeUp>
    </section>
  )
}
