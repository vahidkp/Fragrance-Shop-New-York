import Image from 'next/image'
import Link from 'next/link'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import { ArrowRight } from '@/components/ui/Icons'

export function StoryStrip() {
  return (
    <section id="story" className="bg-lav-50 py-20 md:py-28 lg:py-32 relative overflow-hidden">
      <div className="container-fsny grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <AnimateOnScroll className="lg:col-span-6 relative">
          <div className="relative">
            <div className="relative h-[420px] lg:h-[520px]">
              <Image
                src="/images/fsny_browsing_oils_1777921803954.png"
                alt="Inside Fragrance Shop New York's blending bar"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="hidden md:block absolute -bottom-8 -right-8 w-44 h-56 border border-lav-300 bg-cream overflow-hidden shadow-xl">
              <Image
                src="/images/fsny_product_flatlay_1777921786120.png"
                alt="Lavender oil bottles"
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.2} className="lg:col-span-6">
          <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-700 mb-4">
            Our Story
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal font-medium leading-[1.05] mb-6">
            Made in the East Village <span className="italic text-lav-700">since 1992.</span>
          </h2>
          <p className="font-body text-base text-stone leading-relaxed mb-5 max-w-md">
            Three decades ago, a single shopfront on East 4th Street opened with a radical idea: what if a
            perfume could be made <em className="italic">for one person, with that person, in the same room</em>?
          </p>
          <p className="font-body text-base text-stone leading-relaxed mb-8 max-w-md">
            Today, that same lavender storefront still does exactly that — over 5,000 custom blends and
            counting. No mass production. No celebrity face. Just you, our specialist, and 200 bottles
            of possibility.
          </p>
          <Link
            href="/book"
            className="group inline-flex items-center gap-2 font-label text-[11px] tracking-[0.28em] uppercase text-lav-700 border-b border-lav-300 pb-1 hover:text-lav-900 hover:border-lav-700 transition"
          >
            Visit the Studio
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
