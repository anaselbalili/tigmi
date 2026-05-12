import { HeroSection } from './HeroSection'
import { AboutSection } from './AboutSection'
import { HarmonySection } from './HarmonySection'
import { ArtisantSection } from './ArtisantSection'
import { CategoriesSection } from './CategoriesSection'
import { HeritageCollectionSection } from './HeritageCollectionSection'
import { ExperienceTigmiSection } from './ExperienceTigmiSection'
import { FavoritesSection } from './FavoritesSection'
import { FeaturedProducts } from './FeaturedProducts'
import { WhyUs } from './WhyUs'
import { Testimonials } from './Testimonials'
import { Newsletter } from './Newsletter'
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
      <FavoritesSection />
     {/* <FeaturedProducts /> */}
     {/* <WhyUs /> */}
      {/* <Testimonials /> */}
   {/*   <Newsletter /> */}
      <Footer />
    </>
  )
}

