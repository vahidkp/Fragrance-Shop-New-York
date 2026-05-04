import Link from 'next/link'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'

const families = [
  {
    name: 'Floral',
    slug: 'florals',
    body: 'Damask rose and white jasmine petals harvested at dawn.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-6 h-6">
        <circle cx="16" cy="16" r="2.5" fill="currentColor" />
        {Array.from({ length: 6 }).map((_, i) => {
          const a = (i / 6) * Math.PI * 2
          const cx = 16 + Math.cos(a) * 6
          const cy = 16 + Math.sin(a) * 6
          return <ellipse key={i} cx={cx} cy={cy} rx="3" ry="1.8" transform={`rotate(${(a*180)/Math.PI} ${cx} ${cy})`} />
        })}
      </svg>
    ),
  },
  {
    name: 'Woody',
    slug: 'earthy',
    body: 'Creamy sandalwood base blended with aged cedar essence.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-6 h-6">
        <path d="M16 4 L16 28" />
        <path d="M16 9 L8 5" /><path d="M16 9 L24 5" />
        <path d="M16 14 L7 11" /><path d="M16 14 L25 11" />
        <path d="M16 19 L8 17" /><path d="M16 19 L24 17" />
      </svg>
    ),
  },
  {
    name: 'Musk',
    slug: 'musks',
    body: 'Velvet musk accord creating a soft, skin-like finish.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-6 h-6">
        <path d="M10 22 Q6 16 10 12 Q14 8 18 12 Q22 16 18 22 Q16 25 14 25 Q12 25 10 22 Z" />
        <path d="M22 15 Q26 13 26 18" />
        <circle cx="13" cy="17" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
]

export function ScentFamilies() {
  return (
    <section id="scent-families" className="bg-lav-50 py-20 md:py-28 lg:py-32 relative">
      <div className="container-fsny">
        <AnimateOnScroll className="text-center mb-14 lg:mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-[44px] text-charcoal font-medium leading-tight">
            A Multi-Layered Harmony
          </h2>
          <span aria-hidden className="block w-14 h-px bg-lav-500 mx-auto mt-5" />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7 max-w-5xl mx-auto">
          {families.map((f, i) => (
            <AnimateOnScroll key={f.slug} delay={i * 0.1}>
              <Link
                href={`/shop?category=${f.slug}`}
                className="group block bg-white px-7 py-10 lg:py-12 text-center hover:shadow-md transition-all duration-300 h-full"
              >
                <div className="w-16 h-16 rounded-full bg-lav-100 group-hover:bg-lav-200 mx-auto flex items-center justify-center mb-6 text-lav-700 transition-colors">
                  {f.icon}
                </div>
                <h3 className="font-heading text-xl text-charcoal mb-3">{f.name}</h3>
                <p className="font-body text-sm text-stone leading-relaxed max-w-[230px] mx-auto">
                  {f.body}
                </p>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
