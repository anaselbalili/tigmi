'use client'

import Image from 'next/image'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronLeft, ChevronRight, Hammer, Heart, MessageCircle, Minus, Plus, ShoppingCart, Star } from 'lucide-react'
import type { Product } from '@/types'
import { OrderModal } from '@/components/OrderModal'
import { cartLineId, MAX_QUANTITY, useCartStore } from '@/lib/cartStore'
import { ORDER_COPY } from '@/lib/orderMode'
import { formatMAD } from '@/lib/products'

/** Interactive part of the product page: gallery, options, cart and order actions. */
export function ProductDetail({ product }: { product: Product }) {
  const [[imageIndex, direction], setImage] = useState<[number, number]>([0, 0])
  const imageCount = product.images.length
  const showImage = (next: number) =>
    setImage(([current]) => [((next % imageCount) + imageCount) % imageCount, next > current ? 1 : -1])
  const [quantity, setQuantity] = useState(1)
  const [color, setColor] = useState(product.colorOptions[0]?.name)
  const [isOrderOpen, setIsOrderOpen] = useState(false)
  const [justAdded, setJustAdded] = useState(false)

  const addItem = useCartStore((state) => state.addItem)
  const openDrawer = useCartStore((state) => state.openDrawer)
  const isFavorite = useCartStore((state) => state.favorites.includes(product.id))
  const toggleFavorite = useCartStore((state) => state.toggleFavorite)

  const rating = product.reviews.length
    ? product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length
    : 0

  const handleAdd = () => {
    addItem(product, quantity, color)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1800)
    openDrawer()
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        {/* Gallery */}
        <div>
          <div
            className="group/gallery relative aspect-square overflow-hidden rounded-3xl bg-[#F3EEE7] md:aspect-[4/3] lg:aspect-[1/1.05]"
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') showImage(imageIndex + 1)
              if (event.key === 'ArrowLeft') showImage(imageIndex - 1)
            }}
          >
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={imageIndex}
                custom={direction}
                className="absolute inset-0"
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 40, scale: 1.02 }),
                  center: { opacity: 1, x: 0, scale: 1 },
                  exit: (d: number) => ({ opacity: 0, x: d * -40 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                drag={imageCount > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) showImage(imageIndex + 1)
                  else if (info.offset.x > 60) showImage(imageIndex - 1)
                }}
              >
                <Image
                  src={product.images[imageIndex]}
                  alt={imageCount > 1 ? `${product.name} — photo ${imageIndex + 1} sur ${imageCount}` : product.name}
                  fill
                  priority={imageIndex === 0}
                  draggable={false}
                  className="pointer-events-none select-none object-cover"
                  sizes="(min-width: 1024px) 55vw, 100vw"
                />
              </motion.div>
            </AnimatePresence>
            {imageCount > 1 && (
              <>
                {[
                  { step: -1, label: 'Photo précédente', Icon: ChevronLeft, side: 'left-3' },
                  { step: 1, label: 'Photo suivante', Icon: ChevronRight, side: 'right-3' },
                ].map(({ step, label, Icon, side }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => showImage(imageIndex + step)}
                    aria-label={label}
                    className={`absolute top-1/2 ${side} z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#582913] shadow-md transition-[opacity,transform] duration-300 hover:scale-105 focus-visible:opacity-100 md:opacity-0 md:group-hover/gallery:opacity-100`}
                  >
                    <Icon size={20} aria-hidden />
                  </button>
                ))}
                <span className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/45 px-3 py-1 font-inter text-xs tabular-nums text-white backdrop-blur-sm" aria-hidden>
                  {imageIndex + 1} / {imageCount}
                </span>
              </>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-3" role="group" aria-label="Photos du produit">
              {product.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => showImage(i)}
                  aria-label={`Photo ${i + 1}`}
                  aria-pressed={i === imageIndex}
                  className={`relative h-20 w-20 overflow-hidden rounded-xl transition-opacity duration-300 ${
                    i === imageIndex ? '' : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                  {i === imageIndex && (
                    <motion.span
                      layoutId={`thumb-${product.id}`}
                      className="absolute inset-0 rounded-xl border-2 border-[#944C22]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-5">
          <div>
            <h1 className="font-cormorant-force text-4xl font-semibold leading-[0.95] text-[#582913] md:text-5xl">
              {product.name}
            </h1>
            {product.reviews.length > 0 && (
              <a href="#avis" className="mt-3 inline-flex items-center gap-1.5 font-inter text-sm text-[#5A4134] hover:underline">
                <Star size={15} className="text-[#EEB727]" fill="currentColor" aria-hidden />
                {rating.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} · {product.reviews.length} avis
              </a>
            )}
          </div>
          <p className="flex flex-wrap items-baseline gap-3">
            <span className="font-inter text-3xl font-semibold text-[#C16C2F]">{formatMAD(product.priceMAD)}</span>
            <span className="font-inter text-sm text-[#7A5C4A]">≈ {product.priceEUR}&nbsp;€</span>
            {ORDER_COPY.badge && (
              <span className="self-center rounded-full bg-[#F3EEE7] px-3 py-1 font-inter text-xs font-medium text-[#582913]">{ORDER_COPY.badge}</span>
            )}
          </p>
          <p className="font-inter text-base leading-relaxed text-[#3E2B22]">{product.description}</p>
          <ul className="space-y-1.5">
            {product.details.map((detail) => (
              <li key={detail} className="flex items-center gap-2 font-inter text-sm text-[#3E2B22]">
                <Check size={15} className="text-[#668C8A]" aria-hidden /> {detail}
              </li>
            ))}
          </ul>
          <p className="font-inter text-sm text-[#5A4134]">
            Façonné par {product.artisan} · {product.region}
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E6B79C] bg-white/80 p-4">
              <p className="font-inter text-sm font-semibold text-[#5A4134]" id="qty-label">
                Quantité
              </p>
              <div className="mt-2 inline-flex items-center rounded-full border border-[#D5BBAA] bg-white" role="group" aria-labelledby="qty-label">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-[#582913] transition active:scale-90 disabled:opacity-40"
                  disabled={quantity <= 1}
                  aria-label="Diminuer la quantité"
                >
                  <Minus size={15} />
                </button>
                <span className="min-w-8 text-center font-inter text-base text-[#2D211D]" aria-live="polite">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
                  disabled={quantity >= MAX_QUANTITY}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-[#582913] transition active:scale-90 disabled:opacity-40"
                  aria-label="Augmenter la quantité"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>

            {product.colorOptions.length > 0 && (
              <fieldset className="rounded-xl border border-[#E6B79C] bg-white/80 p-4">
                <legend className="sr-only">Couleur</legend>
                <p className="font-inter text-sm font-semibold text-[#5A4134]" aria-hidden>
                  Couleur : <span className="font-normal">{color}</span>
                </p>
                <div className="mt-2 flex items-center gap-2">
                  {product.colorOptions.map((option) => (
                    <button
                      key={option.name}
                      type="button"
                      onClick={() => setColor(option.name)}
                      aria-pressed={color === option.name}
                      aria-label={option.name}
                      title={option.name}
                      className={`h-8 w-8 rounded-full border-2 ring-offset-2 transition-all ${
                        color === option.name ? 'border-white ring-2 ring-[#582913]' : 'border-white hover:ring-1 hover:ring-[#D5BBAA]'
                      }`}
                      style={{ backgroundColor: option.hex }}
                    />
                  ))}
                </div>
              </fieldset>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <motion.button
              type="button"
              onClick={handleAdd}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-w-[220px] flex-1 items-center justify-center gap-2 rounded-full bg-[#944C22] px-6 py-3.5 font-inter text-base font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#944C22] focus-visible:ring-offset-2"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={justAdded ? 'added' : 'add'}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex items-center gap-2"
                >
                  {justAdded ? <Check size={18} aria-hidden /> : <ShoppingCart size={18} aria-hidden />}
                  {justAdded ? 'Ajouté au panier' : 'Ajouter au panier'}
                </motion.span>
              </AnimatePresence>
            </motion.button>
            <button
              type="button"
              onClick={() => setIsOrderOpen(true)}
              className="min-w-[180px] flex-1 rounded-full border border-[#944C22] px-6 py-3.5 font-inter text-base font-medium text-[#944C22] transition-colors hover:bg-[#944C22] hover:text-white"
            >
              {ORDER_COPY.productCta}
            </button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={() => toggleFavorite(product.id)}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center self-center rounded-full border border-[#E6B79C] text-[#582913] transition-colors hover:border-[#944C22]"
            >
              <motion.span key={String(isFavorite)} initial={{ scale: isFavorite ? 0.4 : 1 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 15 }}>
                <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} className={isFavorite ? 'text-[#9D1A2A]' : ''} />
              </motion.span>
            </motion.button>
          </div>

          <ul className="grid gap-2 rounded-xl bg-[#F3EEE7] p-4 font-inter text-sm text-[#3E2B22] sm:grid-cols-2">
            <li className="flex items-start gap-2">
              <Hammer size={16} className="mt-0.5 shrink-0 text-[#944C22]" aria-hidden />
              Façonnée à la main, à la commande
            </li>
            <li className="flex items-start gap-2">
              <MessageCircle size={16} className="mt-0.5 shrink-0 text-[#944C22]" aria-hidden />
              {ORDER_COPY.productNote}
            </li>
          </ul>

          <div className="rounded-xl border border-[#E6B79C] bg-white/80 p-4">
            <h2 className="font-cormorant-force text-2xl text-[#582913]">Fiche technique</h2>
            <dl className="mt-3 space-y-2">
              {product.technicalSheet.map((spec) => (
                <div key={spec.label} className="flex items-start justify-between gap-4 border-b border-[#EFD9CB] pb-2 last:border-0">
                  <dt className="font-inter text-sm font-semibold text-[#5A4134]">{spec.label}</dt>
                  <dd className="text-right font-inter text-sm text-[#2D211D]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {product.reviews.length > 0 && (
            <div id="avis" className="scroll-mt-28 rounded-xl border border-[#E6B79C] bg-white/80 p-4">
              <h2 className="font-cormorant-force text-2xl text-[#582913]">Avis clients</h2>
              <ul className="mt-3 space-y-3">
                {product.reviews.map((review) => (
                  <li key={review.author + review.text}>
                    <div className="mb-1 flex items-center justify-between">
                      <span className="font-inter text-sm font-semibold text-[#2D211D]">{review.author}</span>
                      <span className="flex items-center gap-0.5 text-[#EEB727]" role="img" aria-label={`${review.rating} sur 5`}>
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star key={i} size={13} fill={i < review.rating ? 'currentColor' : 'none'} aria-hidden />
                        ))}
                      </span>
                    </div>
                    <p className="font-inter text-sm text-[#4A3A31]">{review.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <OrderModal
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        cartItems={[{ lineId: cartLineId(product.id, color), product, quantity, color }]}
      />
    </>
  )
}
