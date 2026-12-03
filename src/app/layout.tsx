import type { Metadata } from 'next'
import {
  Cormorant_Garamond,
  Inter,
  Playfair_Display,
  Prata,
} from 'next/font/google'
import './globals.css'
import { LayoutClient } from './LayoutClient'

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
  title: 'Tigmi — Moroccan Home Décor',
  description:
    'Authentic handcrafted Moroccan home décor including zellige mirrors, Berber rugs, tadelakt pottery, copper lanterns, and handwoven baskets created by artisans across Morocco.',
  openGraph: {
    title: 'Tigmi — Moroccan Home Décor',
    description: 'Discover authentic handcrafted Moroccan treasures',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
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
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  )
}

