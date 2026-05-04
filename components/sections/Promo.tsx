import Image from 'next/image'
import Link from 'next/link'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'

const floatingChips = [
  { label: 'Peach', emoji: '🍑', top: '-6%', left: '70%', size: 56 },
  { label: 'Petal', emoji: '🌸', top: '14%', left: '6%', size: 44 },
  { label: 'Lemon', emoji: '🍋', top: '78%', left: '8%', size: 50 },
  { label: 'Leaf', emoji: '🌿', top: '82%', left: '74%', size: 48 },
  { label: 'Bud', emoji: '✿', top: '50%', left: '92%', size: 38 },
]

export function Promo() {
  return (
    <section className="bg-lav-50 py-20 md:py-28 lg:py-32 relative overflow-hidden">
      <div className="container-fsny">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <AnimateOnScroll>
            <p className="font-label text-[10px] tracking-[0.32em] uppercase text-lav-700 mb-6">
              FSNY15
            </p>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-charcoal font-medium leading-[1.02] mb-6">
              Get 15% Off
            </h2>
            <p className="font-body text-base text-stone leading-relaxed mb-8 max-w-md">
              On your first scent session this season. Use code at checkout
              when booking online — valid for personal and duo sessions.
            </p>

            <p className="font-display text-xl text-charcoal italic mb-3">
              French Lavender Body Oil <span className="text-stone not-italic">— Limited</span>
            </p>
            <p className="font-body text-sm text-stone leading-relaxed mb-9 max-w-md">
              Why are they unboxed? Sometimes packaging is damaged in transit, torn,
              or in less than perfect condition — the oil inside is untouched and beautiful.
            </p>

            <Link
              href="/book"
              className="inline-flex items-center justify-center bg-charcoal text-cream font-label text-[10px] tracking-[0.32em] uppercase px-9 py-4 hover:bg-lav-700 transition-colors duration-300"
            >
              Shop the Offer
            </Link>
          </AnimateOnScroll>

          {/* Visual */}
          <AnimateOnScroll delay={0.2} className="relative">
            <div className="relative aspect-square max-w-[520px] mx-auto">
              {/* Dashed circle */}
              <div
                aria-hidden
                className="absolute inset-4 rounded-full border border-dashed border-lav-300/80"
              />
              <div
                aria-hidden
                className="absolute inset-12 rounded-full bg-lav-50/60"
              />

              {/* Center bottle on driftwood */}
              <div className="absolute inset-12 rounded-full overflow-hidden">
                <Image
                  src="/images/fsny_product_flatlay_1777921786120.png"
                  alt="Featured fragrance bottle on driftwood"
                  fill
                  sizes="500px"
                  className="object-cover"
                />
              </div>

              {/* Floating chips */}
              {floatingChips.map((c, i) => (
                <div
                  key={c.label}
                  className="absolute bg-cream rounded-full shadow-md flex items-center justify-center animate-float"
                  style={{
                    top: c.top,
                    left: c.left,
                    width: c.size,
                    height: c.size,
                    animationDelay: `${i * 0.6}s`,
                  }}
                  aria-hidden
                >
                  <span style={{ fontSize: c.size * 0.45 }}>{c.emoji}</span>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
