import type { Metadata, Viewport } from 'next'
import {
  Cormorant_Garamond,
  Inter,
  Playfair_Display,
  Prata,
} from 'next/font/google'
import './globals.css'
import { LayoutClient } from './LayoutClient'
import { Footer } from '@/components/Footer'
import { SITE } from '@/lib/site'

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

export const viewport: Viewport = {
  themeColor: '#F4F2ED',
  viewportFit: 'cover', // lets env(safe-area-inset-*) work on phones with a notch
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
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
    siteName: 'TIGMI',
    images: [{ url: '/home2.webp', alt: 'Poufs et artisanat marocain TIGMI' }],
  },
  twitter: { card: 'summary_large_image' },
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
        <a
          href="#contenu"
          className="sr-only z-[100] rounded-full bg-[#944C22] px-5 py-3 font-inter text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Aller au contenu
        </a>
        <LayoutClient footer={<Footer />}>{children}</LayoutClient>
      </body>
    </html>
  )
}

