import { HeroSection } from './HeroSection'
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
      <FavoritesSection />
      <FeaturedProducts />
      <WhyUs />
      <Testimonials />
      <Newsletter />
      <Footer />
    </>
  )
}

