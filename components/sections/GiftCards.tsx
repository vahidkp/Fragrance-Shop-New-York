import Image from 'next/image'
import Link from 'next/link'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import { ArrowRight } from '@/components/ui/Icons'

export function GiftCards() {
  return (
    <section id="gift-cards" className="bg-lav-100 py-20 md:py-28 lg:py-32 relative">
      <div className="container-fsny">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimateOnScroll>
            <div className="relative h-[420px] lg:h-[520px] bg-cream">
              <Image
                src="/images/fsny_finished_bottle_1777921835594.png"
                alt="An elegant gift card with a custom perfume bottle"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              {/* Floating gift "envelope" */}
              <div className="absolute -bottom-6 -right-6 bg-cream border border-lav-200 px-7 py-5 shadow-xl max-w-[230px]">
                <p className="font-label text-[10px] tracking-[0.25em] uppercase text-stone mb-1">
                  From $65
                </p>
                <p className="font-display text-2xl text-charcoal leading-tight">
                  An hour they will not forget.
                </p>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.2}>
            <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-700 mb-4">
              Gift Cards
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal font-medium leading-[1.05] mb-6">
              Give the gift <br />
              of <span className="italic text-lav-700">a scent session.</span>
            </h2>
            <p className="font-body text-base text-stone leading-relaxed mb-8 max-w-md">
              The most thoughtful present in New York City. Recipient chooses any session type — personal,
              duo, or group — and walks home with a custom bottle bearing their name.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/#gift-cards"
                className="group inline-flex items-center gap-2 bg-lav-700 text-white font-label text-[11px] tracking-[0.28em] uppercase px-8 py-4 hover:bg-lav-900 transition"
              >
                Buy a Gift Card <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center gap-2 border border-lav-300 text-lav-700 font-label text-[11px] tracking-[0.28em] uppercase px-8 py-4 hover:bg-lav-50 transition"
              >
                Browse Sessions
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
