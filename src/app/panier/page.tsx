import type { Metadata } from 'next'
import { CartView } from './CartView'

export const metadata: Metadata = {
  title: 'Votre panier',
  robots: { index: false },
}

export default function PanierPage() {
  return <CartView />
}
