'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { PRODUCTS, type Product } from '@/lib/data/products'
import { ProductCard } from './ProductCard'
import { ScentDrawer } from './ScentDrawer'
import { FilterBar } from './FilterBar'
import { ArrowRight } from '@/components/ui/Icons'
import { BotanicalSprig } from '@/components/ui/BotanicalSprig'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'

export function ShopClient() {
  const [active, setActive] = useState('all')
  const [sort, setSort] = useState('popular')
  const [drawer, setDrawer] = useState<Product | null>(null)

  const products = useMemo(() => {
    let list = active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)
    list = [...list].sort((a, b) => {
      if (sort === 'newest') return Number(!!b.isNew) - Number(!!a.isNew)
      if (sort === 'alpha') return a.title.localeCompare(b.title)
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      // popular
      return Number(!!b.isBestSeller) - Number(!!a.isBestSeller)
    })
    return list
  }, [active, sort])

  return (
    <>
      {/* Hero */}
      <section className="bg-cream pt-32 pb-12 lg:pt-40 lg:pb-16 relative overflow-hidden">
        <BotanicalSprig className="absolute -right-12 top-20 h-72 opacity-[0.07] hidden lg:block" />
        <div className="container-fsny">
          <nav className="font-label text-[10px] tracking-[0.3em] uppercase text-stone mb-8">
            <Link href="/" className="hover:text-lav-700">Home</Link>
            <span className="mx-3 text-lav-300">›</span>
            <span className="text-lav-700">Shop</span>
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 items-end">
            <div>
              <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-700 mb-4">
                Fragrance Catalog
              </p>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-charcoal font-medium leading-[1.02] mb-5">
                Explore our <span className="italic text-lav-700">200+ oils.</span>
              </h1>
              <p className="font-body text-base lg:text-lg text-stone font-light max-w-xl leading-relaxed">
                A curated selection of our most-loved house blends and pure botanical oils, available
                online or at the bar. Refills always welcome — bring your bottle in.
              </p>
            </div>
            <div className="lg:justify-self-end max-w-md">
              <div className="bg-warm border border-lav-200 px-6 py-5">
                <p className="font-note italic text-sm text-stone leading-relaxed">
                  Looking for something nobody else has? Our online catalog is the small slice — at the
                  studio you can choose from <em className="text-lav-700 not-italic">200+ raw oils</em> and
                  build a fragrance from scratch.
                </p>
                <Link
                  href="/book"
                  className="group inline-flex items-center gap-2 mt-4 font-label text-[10px] tracking-[0.28em] uppercase text-lav-700 border-b border-lav-300 pb-1 hover:text-lav-900 hover:border-lav-700"
                >
                  Book a Custom Session <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter bar */}
      <FilterBar
        active={active}
        sort={sort}
        count={products.length}
        onChange={setActive}
        onSort={setSort}
      />

      {/* Grid */}
      <section className="bg-cream pb-24 pt-10">
        <div className="container-fsny">
          {products.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-display text-2xl text-charcoal mb-2">No matches in this category yet.</p>
              <p className="font-body text-sm text-stone mb-6">Try another scent family — or visit the studio.</p>
              <button
                onClick={() => setActive('all')}
                className="font-label text-[11px] tracking-[0.25em] uppercase text-lav-700 underline underline-offset-4"
              >
                See all fragrances
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
              {products.map((p, i) => (
                <AnimateOnScroll key={p.id} delay={(i % 4) * 0.05}>
                  <ProductCard product={p} onQuickView={setDrawer} />
                </AnimateOnScroll>
              ))}

              {/* Mid-grid CTA */}
              {products.length > 6 && (
                <AnimateOnScroll className="col-span-2 lg:col-span-3 xl:col-span-4">
                  <div className="bg-lav-700 text-cream px-8 py-10 lg:px-12 lg:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
                    <BotanicalSprig className="absolute -right-8 top-0 h-full opacity-[0.10]" />
                    <div className="relative">
                      <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-200 mb-3">
                        Made in NYC
                      </p>
                      <h3 className="font-display text-3xl lg:text-4xl text-cream font-medium mb-2 leading-tight">
                        Want something <em className="italic text-gold">truly yours</em>?
                      </h3>
                      <p className="font-body text-sm lg:text-base text-lav-100/90 max-w-md">
                        Skip the catalog. Book a one-on-one session and compose a fragrance no one else in the
                        world is wearing.
                      </p>
                    </div>
                    <Link
                      href="/book"
                      className="shrink-0 bg-cream text-lav-900 font-label text-[11px] tracking-[0.28em] uppercase px-8 py-4 hover:bg-white transition relative"
                    >
                      Book a Session →
                    </Link>
                  </div>
                </AnimateOnScroll>
              )}
            </div>
          )}
        </div>
      </section>

      <ScentDrawer product={drawer} isOpen={!!drawer} onClose={() => setDrawer(null)} />
    </>
  )
}
