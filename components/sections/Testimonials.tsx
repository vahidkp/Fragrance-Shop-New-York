import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import { StarRating } from '@/components/ui/StarRating'
import { TESTIMONIALS } from '@/lib/data/products'

export function Testimonials() {
  return (
    <section className="bg-lav-100 py-20 md:py-28 lg:py-32 relative overflow-hidden">
      <div className="container-fsny">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-16">
          <AnimateOnScroll className="lg:col-span-7">
            <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-700 mb-4">
              From Our Guests
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal font-medium leading-[1.05]">
              5,000+ scents <span className="italic text-lav-700">created here.</span>
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.15} className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-2">
              <StarRating score={5} />
              <p className="font-display text-2xl text-charcoal">4.9 / 5</p>
            </div>
            <p className="font-body text-sm text-stone">
              Across 600+ reviews on Google, Yelp, and TripAdvisor.
            </p>
          </AnimateOnScroll>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <AnimateOnScroll key={t.id} delay={i * 0.12}>
              <figure className="bg-cream border border-lav-100 p-8 lg:p-10 h-full flex flex-col">
                <StarRating score={t.score} />
                <blockquote className="font-display italic text-2xl text-charcoal leading-snug mt-6 mb-8 flex-1">
                  "{t.quote}"
                </blockquote>
                <figcaption>
                  <p className="font-heading text-base text-charcoal">{t.name}</p>
                  <p className="font-label text-[10px] tracking-[0.25em] uppercase text-stone mt-1">
                    {t.location} · {t.source}
                  </p>
                </figcaption>
              </figure>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
