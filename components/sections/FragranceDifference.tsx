import Image from 'next/image'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'

const features = [
  {
    n: '01',
    title: 'Sustainably Sourced',
    body: 'Botanical essences ethically harvested from growers across the world.',
  },
  {
    n: '02',
    title: 'Long-lasting Wear',
    body: 'Concentrated oil formulations designed to linger for 12+ hours.',
  },
  {
    n: '03',
    title: 'Phthalate Free',
    body: 'Pure ingredients only. No harsh chemicals or synthetic fillers.',
  },
  {
    n: '04',
    title: 'Cruelty Free',
    body: 'Never tested on animals. Vegan-friendly, ethically blended formulations.',
  },
]

export function FragranceDifference() {
  return (
    <section className="bg-lav-100 py-20 md:py-28 lg:py-32 relative">
      <div className="container-fsny">
        <AnimateOnScroll className="text-center mb-16 lg:mb-20">
          <h2 className="font-display text-3xl md:text-4xl lg:text-[44px] text-charcoal font-medium leading-tight">
            The Fragrance Difference
          </h2>
          <span aria-hidden className="block w-14 h-px bg-lav-500 mx-auto mt-5" />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr_1fr] gap-10 lg:gap-16 items-center">
          {/* Left features */}
          <div className="space-y-12 lg:space-y-16 order-2 lg:order-1 lg:text-right">
            {features.slice(0, 2).map((f, i) => (
              <AnimateOnScroll key={f.n} delay={i * 0.1}>
                <p className="font-label text-[10px] tracking-[0.3em] uppercase text-stone mb-3">
                  {f.n}
                </p>
                <h3 className="font-heading text-lg text-charcoal mb-2">{f.title}</h3>
                <p className="font-body text-sm text-stone leading-relaxed max-w-[220px] lg:ml-auto">
                  {f.body}
                </p>
              </AnimateOnScroll>
            ))}
          </div>

          {/* Center image */}
          <AnimateOnScroll delay={0.2} className="order-1 lg:order-2 relative">
            <div className="relative h-[380px] sm:h-[460px] lg:h-[540px]">
              <Image
                src="/images/fsny_finished_bottle_1777921835594.png"
                alt="Fragrance bottle on stone with white flowering branch"
                fill
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="object-contain"
              />
            </div>
          </AnimateOnScroll>

          {/* Right features */}
          <div className="space-y-12 lg:space-y-16 order-3">
            {features.slice(2, 4).map((f, i) => (
              <AnimateOnScroll key={f.n} delay={i * 0.1 + 0.15}>
                <p className="font-label text-[10px] tracking-[0.3em] uppercase text-stone mb-3">
                  {f.n}
                </p>
                <h3 className="font-heading text-lg text-charcoal mb-2">{f.title}</h3>
                <p className="font-body text-sm text-stone leading-relaxed max-w-[220px]">
                  {f.body}
                </p>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
