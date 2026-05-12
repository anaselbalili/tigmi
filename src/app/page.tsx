import { HeroSection } from './HeroSection'
import { AboutSection } from './AboutSection'
import { HarmonySection } from './HarmonySection'
import { ArtisantSection } from './ArtisantSection'
import { CategoriesSection } from './CategoriesSection'
import { HeritageCollectionSection } from './HeritageCollectionSection'
import { ExperienceTigmiSection } from './ExperienceTigmiSection'
import { FavoritesSection } from './FavoritesSection'
import { InstagramSection } from './InstagramSection'
import { Footer } from './Footer'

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
      {/* <FavoritesSection /> */}
      <InstagramSection />
     {/* <FeaturedProducts /> */}
     {/* <WhyUs /> */}
      {/* <Testimonials /> */}
   {/*   <Newsletter /> */}
      <Footer />
    </>
  )
}

