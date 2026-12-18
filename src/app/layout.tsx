import type { Metadata } from 'next'
import {
  Cormorant_Garamond,
  Inter,
  Playfair_Display,
  Prata,
} from 'next/font/google'
import './globals.css'
import { LayoutClient } from './LayoutClient'
import { Footer } from '@/components/Footer'

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-cormorant-garamond',
  weight: ['400', '500', '600', '700'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const prata = Prata({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-prata-loaded',
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-playfair-display',
  weight: ['400', '500', '700'],
})

export const metadata: Metadata = {
  title: {
    default: 'TIGMI — Artisanat marocain d’exception',
    template: '%s | TIGMI',
  },
  description:
    'Mobilier, luminaires, décoration et maroquinerie façonnés à la main par des maîtres artisans marocains. Cuivre, zellige, cuir et cèdre.',
  openGraph: {
    title: 'TIGMI — Artisanat marocain d’exception',
    description: 'Des pièces uniques façonnées à la main, entre tradition et modernité.',
    type: 'website',
    locale: 'fr_FR',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fr"
      className={`${cormorantGaramond.variable} ${inter.variable} ${prata.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body 
        className="min-h-screen flex flex-col bg-tigmi-sand"
        style={{
          backgroundColor: '#FAF8F5',
          backgroundImage:
            'linear-gradient(rgba(250, 248, 245, 0.42), rgba(250, 248, 245, 0.42)), url(/pattern.webp)',
          backgroundRepeat: 'repeat',
          backgroundSize: '1000px 550px',
        }}
      >
        <LayoutClient footer={<Footer />}>{children}</LayoutClient>
      </body>
    </html>
  )
}

