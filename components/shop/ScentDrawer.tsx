'use client'
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore } from '@/lib/store/cart'
import type { Product } from '@/lib/data/products'
import { ScentTag } from '@/components/ui/ScentTag'

export function ScentDrawer({
  product,
  isOpen,
  onClose,
}: {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}) {
  const addItem = useCartStore((s) => s.addItem)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <AnimatePresence>
      {isOpen && product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-charcoal/50 z-40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="fixed right-0 top-0 h-full w-full max-w-lg bg-cream z-50 overflow-y-auto shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-cream/90 text-charcoal hover:text-lav-700 text-xl z-10 backdrop-blur"
            >
              ✕
            </button>

            <div className="relative h-72 bg-lav-50">
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="500px"
                className="object-cover"
              />
            </div>

            <div className="p-8">
              <p className="font-label text-[10px] tracking-[0.3em] uppercase text-lav-700 mb-2">
                {product.categoryLabel}
              </p>
              <h2 className="font-display text-4xl text-charcoal font-medium leading-tight mb-1">
                {product.title}
              </h2>
              <p className="font-display text-2xl italic text-lav-700 mb-7">
                ${product.price.toFixed(2)} · 30ml
              </p>

              <p className="font-body text-base text-stone leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Scent profile */}
              <div className="bg-warm border border-lav-100 p-6 rounded-sm space-y-4 mb-7">
                <h3 className="font-label text-[10px] tracking-[0.3em] uppercase text-stone">
                  Scent Profile
                </h3>
                {[
                  ['Top', product.topNotes],
                  ['Heart', product.midNotes],
                  ['Base', product.baseNotes],
                ].map(([label, notes]) => {
                  const list = notes as string[]
                  if (!list || list.length === 0) return null
                  return (
                    <div key={String(label)} className="flex gap-4">
                      <span className="font-note italic text-sm text-stone w-14 shrink-0 pt-0.5">
                        {label}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {list.map((n) => (
                          <ScentTag key={n} note={n} />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Intensity */}
              <div className="mb-7">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="font-label text-[10px] tracking-[0.3em] uppercase text-stone">
                    Intensity
                  </span>
                  <span className="font-display text-base text-lav-700">
                    {product.intensity}/5
                  </span>
                </div>
                <div className="h-1 bg-lav-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-lav-500 transition-all"
                    style={{ width: `${(product.intensity / 5) * 100}%` }}
                  />
                </div>
              </div>

              {/* Occasions */}
              {product.occasions.length > 0 && (
                <div className="mb-8">
                  <p className="font-label text-[10px] tracking-[0.3em] uppercase text-stone mb-2">
                    Perfect For
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.occasions.map((o) => (
                      <span
                        key={o}
                        className="font-body text-xs text-charcoal border border-lav-200 px-3 py-1 rounded-full"
                      >
                        {o}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={() => {
                  addItem({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    category: product.categoryLabel,
                  })
                  onClose()
                }}
                className="w-full bg-lav-700 text-white font-label text-xs tracking-[0.3em] uppercase py-4 hover:bg-lav-900 transition-colors"
              >
                Add to Bag — ${product.price.toFixed(2)}
              </button>
              <p className="text-center font-note italic text-sm text-stone mt-4">
                Want a fully custom blend?{' '}
                <Link href="/book" className="text-lav-700 underline underline-offset-4 not-italic font-body">
                  Book a session →
                </Link>
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
