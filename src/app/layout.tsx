import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'
import { LayoutClient } from './LayoutClient'

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant-garamond',
  weight: ['400', '500', '600', '700'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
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
      className={`${cormorantGaramond.variable} ${inter.variable} h-full antialiased`}
    >
      <body 
        className="min-h-screen flex flex-col bg-tigmi-sand"
        style={{
          backgroundImage: 'url(/pattern.png)',
          backgroundRepeat: 'repeat',
          backgroundSize: '1500px 800px',
        }}
      >
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  )
}

