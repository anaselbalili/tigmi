import type { Metadata } from 'next'
import { HeroSection } from './HeroSection'
import { AboutSection } from './AboutSection'
import { HarmonySection } from './HarmonySection'
import { ArtisantSection } from './ArtisantSection'
import { CategoriesSection } from './CategoriesSection'
import { HeritageCollectionSection } from './HeritageCollectionSection'
import { ExperienceTigmiSection } from './ExperienceTigmiSection'
import { InstagramSection } from './InstagramSection'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <HarmonySection />
      <ArtisantSection />
      <CategoriesSection />
      <HeritageCollectionSection />
      <ExperienceTigmiSection />
      <InstagramSection />
    </>
  )
}

