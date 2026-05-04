import Image from 'next/image'
import Link from 'next/link'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'

export function BookHero() {
  return (
    <section className="bg-cream pt-32 pb-16 lg:pt-40 lg:pb-20 relative overflow-hidden">
      <div className="container-fsny">
        <nav className="font-label text-[10px] tracking-[0.3em] uppercase text-stone mb-10">
          <Link href="/" className="hover:text-lav-700">Home</Link>
          <span className="mx-3 text-lav-300">›</span>
          <span className="text-lav-700">Book a Session</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <AnimateOnScroll>
            <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-700 mb-4">
              Custom Perfume Sessions
            </p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-charcoal font-medium leading-[1.02] mb-6">
              Book Your <br />
              <span className="italic text-lav-700">Scent Session.</span>
            </h1>
            <p className="font-body text-lg text-stone font-light mb-10 max-w-md leading-relaxed">
              One-on-one guidance. 200+ oils to explore. A 1oz bottle, labeled with your name, to take home.
            </p>
            <div className="flex gap-10 border-t border-lav-200 pt-8 max-w-lg">
              {[
                ['60–90', 'min sessions'],
                ['200+', 'fragrance oils'],
                ['1992', 'established'],
              ].map(([num, label]) => (
                <div key={label}>
                  <p className="font-display text-3xl text-lav-700 font-semibold">{num}</p>
                  <p className="font-label text-[10px] tracking-[0.25em] uppercase text-stone mt-1">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.2} className="relative">
            <div className="relative h-[360px] lg:h-[460px]">
              <Image
                src="https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=1000&q=85&auto=format"
                alt="Custom perfume blending in progress"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-cream border border-lav-200 px-6 py-4 shadow-xl">
              <p className="font-display text-base italic text-lav-700">From $65</p>
              <p className="font-label text-[10px] tracking-[0.25em] uppercase text-stone mt-1">
                Per session
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
