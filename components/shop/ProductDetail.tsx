'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import type { Product } from '@/lib/data/products'
import { Badge } from '@/components/ui/Badge'
import { ScentTag } from '@/components/ui/ScentTag'
import { BotanicalSprig } from '@/components/ui/BotanicalSprig'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import { CheckIcon, ArrowRight } from '@/components/ui/Icons'
import { useCartStore } from '@/lib/store/cart'
import { ProductCard } from './ProductCard'
import { fadeUp } from '@/lib/animations'

type SizeOption = { ml: number; label: string; multiplier: number }

const PERFUME_SIZES: SizeOption[] = [
  { ml: 15, label: '15 ml', multiplier: 0.55 },
  { ml: 30, label: '30 ml', multiplier: 1 },
  { ml: 50, label: '50 ml', multiplier: 1.5 },
]

const ESSENTIAL_OIL_SIZES: SizeOption[] = [
  { ml: 5, label: '5 ml', multiplier: 0.45 },
  { ml: 15, label: '15 ml', multiplier: 1 },
  { ml: 30, label: '30 ml', multiplier: 1.85 },
]

export function ProductDetail({
  product,
  related,
}: {
  product: Product
  related: Product[]
}) {
  const addItem = useCartStore((s) => s.addItem)
  const [adding, setAdding] = useState(false)
  const [qty, setQty] = useState(1)

  const sizes = product.category === 'essential-oils' ? ESSENTIAL_OIL_SIZES : PERFUME_SIZES
  const baseSize = sizes.find((s) => s.multiplier === 1) ?? sizes[0]
  const [sizeMl, setSizeMl] = useState<number>(baseSize.ml)
  const selectedSize = sizes.find((s) => s.ml === sizeMl) ?? baseSize
  const unitPrice = Math.round(product.price * selectedSize.multiplier)
  const totalPrice = unitPrice * qty
  const productLabel = product.category === 'essential-oils' ? 'pure essential oil' : 'eau de parfum'

  const handleAdd = () => {
    setAdding(true)
    for (let i = 0; i < qty; i++) {
      addItem({
        id: `${product.id}--${selectedSize.ml}ml`,
        title: `${product.title} — ${selectedSize.label}`,
        price: unitPrice,
        image: product.image,
        category: product.categoryLabel,
      })
    }
    setTimeout(() => setAdding(false), 1200)
  }

  const noteRows: Array<[string, string[]]> = [
    ['Top', product.topNotes],
    ['Heart', product.midNotes],
    ['Base', product.baseNotes],
  ]

  return (
    <>
      {/* Breadcrumb + main detail */}
      <section className="bg-cream pt-32 pb-16 lg:pt-40 lg:pb-20 relative overflow-hidden">
        <BotanicalSprig className="absolute -right-12 top-24 h-72 opacity-[0.07] hidden lg:block" />
        <BotanicalSprig className="absolute -left-16 bottom-0 h-64 opacity-[0.05] hidden lg:block rotate-12" />

        <div className="container-fsny">
          <nav className="font-label text-[10px] tracking-[0.3em] uppercase text-stone mb-10">
            <Link href="/" className="hover:text-lav-700">Home</Link>
            <span className="mx-3 text-lav-300">›</span>
            <Link href="/shop" className="hover:text-lav-700">Shop</Link>
            <span className="mx-3 text-lav-300">›</span>
            <span className="text-lav-700">{product.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Image */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="relative"
            >
              <div className="relative aspect-[4/5] bg-lav-50 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                  {product.isNew && <Badge variant="new">New</Badge>}
                  {product.isBestSeller && <Badge variant="bestseller">Bestseller</Badge>}
                </div>
              </div>
              <p className="font-note italic text-sm text-stone mt-4 text-center">
                {selectedSize.label} · hand-poured at our East Village studio
              </p>
            </motion.div>

            {/* Info */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
              className="lg:pt-6"
            >
              <motion.p
                variants={fadeUp}
                className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-700 mb-4"
              >
                {product.categoryLabel}
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="font-display text-5xl md:text-6xl lg:text-7xl text-charcoal font-medium leading-[1.02] mb-4"
              >
                {product.title}
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="font-display text-2xl italic text-lav-700 mb-8"
              >
                ${unitPrice.toFixed(2)}
                <span className="font-body text-sm text-stone not-italic ml-3">· {selectedSize.label} {productLabel}</span>
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="font-body text-base lg:text-lg text-stone leading-relaxed mb-10 max-w-xl"
              >
                {product.description}
              </motion.p>

              {/* Scent profile */}
              <motion.div
                variants={fadeUp}
                className="bg-warm border border-lav-100 p-6 lg:p-8 space-y-5 mb-8"
              >
                <h3 className="font-label text-[10px] tracking-[0.3em] uppercase text-stone">
                  Scent Profile
                </h3>
                {noteRows.map(([label, notes]) => {
                  if (!notes || notes.length === 0) return null
                  return (
                    <div key={label} className="flex gap-5">
                      <span className="font-note italic text-sm text-stone w-14 shrink-0 pt-0.5">
                        {label}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {notes.map((n) => (
                          <ScentTag key={n} note={n} />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </motion.div>

              {/* Intensity */}
              <motion.div variants={fadeUp} className="mb-8">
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
              </motion.div>

              {/* Occasions */}
              {product.occasions.length > 0 && (
                <motion.div variants={fadeUp} className="mb-10">
                  <p className="font-label text-[10px] tracking-[0.3em] uppercase text-stone mb-3">
                    Perfect For
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.occasions.map((o) => (
                      <span
                        key={o}
                        className="font-body text-xs text-charcoal border border-lav-200 px-3 py-1.5 rounded-full"
                      >
                        {o}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Size selector */}
              <motion.div variants={fadeUp} className="mb-8">
                <div className="flex items-baseline justify-between mb-3">
                  <p className="font-label text-[10px] tracking-[0.3em] uppercase text-stone">
                    Bottle Size
                  </p>
                  <span className="font-note italic text-xs text-stone">
                    Refill any bottle at the studio
                  </span>
                </div>
                <div
                  role="radiogroup"
                  aria-label="Select bottle size"
                  className="grid grid-cols-3 gap-2 sm:gap-3"
                >
                  {sizes.map((s) => {
                    const optionPrice = Math.round(product.price * s.multiplier)
                    const selected = s.ml === sizeMl
                    return (
                      <button
                        key={s.ml}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setSizeMl(s.ml)}
                        className={`flex flex-col items-center justify-center px-3 py-3.5 border transition-colors text-center
                          ${selected
                            ? 'bg-lav-700 border-lav-700 text-white'
                            : 'bg-cream border-lav-200 text-charcoal hover:border-lav-500 hover:text-lav-700'}`}
                      >
                        <span className="font-display text-lg leading-none mb-1">{s.label}</span>
                        <span className={`font-label text-[10px] tracking-[0.2em] uppercase ${selected ? 'text-lav-100' : 'text-stone'}`}>
                          ${optionPrice}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>

              {/* Quantity + Add to bag */}
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex items-center border border-lav-200 bg-cream">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-12 h-14 text-lav-700 hover:bg-lav-50 transition text-xl"
                  >
                    −
                  </button>
                  <span className="w-10 text-center font-display text-lg text-charcoal">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(9, q + 1))}
                    aria-label="Increase quantity"
                    className="w-12 h-14 text-lav-700 hover:bg-lav-50 transition text-xl"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={handleAdd}
                  disabled={adding}
                  className={`flex-1 font-label text-xs tracking-[0.3em] uppercase py-4 transition-colors inline-flex items-center justify-center gap-2
                    ${adding ? 'bg-botanical text-white' : 'bg-lav-700 text-white hover:bg-lav-900'}`}
                >
                  {adding ? (
                    <>
                      <CheckIcon className="w-4 h-4" /> Added to Bag
                    </>
                  ) : (
                    <>Add to Bag — ${totalPrice.toFixed(2)}</>
                  )}
                </button>
              </motion.div>

              <motion.p variants={fadeUp} className="font-note italic text-sm text-stone">
                Want a fully custom blend?{' '}
                <Link
                  href="/book"
                  className="text-lav-700 underline underline-offset-4 not-italic font-body inline-flex items-center gap-1 group"
                >
                  Book a one-on-one session
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story / details strip */}
      <section className="bg-warm border-y border-lav-100 py-14 lg:py-20">
        <div className="container-fsny grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {[
            {
              kicker: 'Made in NYC',
              title: 'Hand-poured in small batches',
              body:
                'Every bottle is blended, decanted, and labelled by hand at our East Village studio — never mass-produced.',
            },
            {
              kicker: 'Refill, Always',
              title: 'Bring it back, top it up',
              body:
                'Empty bottles are welcome at the bar — we refill any of our house blends at a fraction of the new-bottle price.',
            },
            {
              kicker: 'Ethically Sourced',
              title: 'Real oils, real provenance',
              body:
                'Bulgarian rose, Haitian vetiver, Madagascan vanilla — every raw material is traceable to its grower.',
            },
          ].map((b, i) => (
            <AnimateOnScroll key={b.kicker} delay={i * 0.1}>
              <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-700 mb-3">
                {b.kicker}
              </p>
              <h3 className="font-display text-2xl text-charcoal font-medium mb-3 leading-snug">
                {b.title}
              </h3>
              <p className="font-body text-sm text-stone leading-relaxed">{b.body}</p>
            </AnimateOnScroll>
          ))}
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-cream py-20 lg:py-28">
          <div className="container-fsny">
            <AnimateOnScroll className="mb-12 max-w-2xl">
              <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-700 mb-3">
                You Might Also Love
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal font-medium leading-[1.05]">
                More from <span className="italic text-lav-700">{product.categoryLabel.toLowerCase()}.</span>
              </h2>
            </AnimateOnScroll>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {related.map((p, i) => (
                <AnimateOnScroll key={p.id} delay={(i % 4) * 0.05} className="h-full">
                  <ProductCard product={p} />
                </AnimateOnScroll>
              ))}
            </div>

            <div className="mt-14 text-center">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 font-label text-[11px] tracking-[0.3em] uppercase text-lav-700 border-b border-lav-300 pb-1 hover:text-lav-900 hover:border-lav-700 group"
              >
                Browse the full catalog
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
