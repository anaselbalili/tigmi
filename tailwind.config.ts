import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'tigmi-dark': '#2C1810',
        'tigmi-terracotta': '#C17B3C',
        'tigmi-gold': '#E8C97A',
        'tigmi-sand': '#FBF7F0',
        'tigmi-leather': '#6B3F2A',
        'tigmi-teal': '#1E5C4B',
        'tigmi-stone': '#8B6E52',
        'tigmi-border': '#E8D5B8',
      },
      fontFamily: {
        garamond: ['var(--font-cormorant-garamond)'],
        inter: ['var(--font-inter)'],
        prata: ['var(--font-prata-loaded)', 'serif'],
        playfair: ['var(--font-playfair-display)', 'serif'],
      },
    },
  },
  plugins: [],
}

export default config
