import type { Metadata } from 'next'
import { FavoritesView } from './FavoritesView'

export const metadata: Metadata = {
  title: 'Mes favoris',
  robots: { index: false },
}

export default function FavorisPage() {
  return <FavoritesView />
}
