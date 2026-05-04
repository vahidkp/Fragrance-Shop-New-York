import Link from 'next/link'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import { ArrowRight } from '@/components/ui/Icons'

const steps = [
  {
    num: '01',
    title: 'Choose Your Oils',
    body: 'Browse 200+ fragrance oils across florals, musks, woods, and citruses. Smell freely — there are no rules at the bar.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-9 h-9">
        <circle cx="32" cy="20" r="6" />
        <path d="M32 26 L32 50" />
        <path d="M20 50 L44 50" />
        <path d="M22 38 Q32 30 42 38" strokeDasharray="2 3" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Blend With a Guide',
    body: 'Sit with our fragrance specialist. Mix, sniff, recalibrate. We compose your blend together, drop by drop.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-9 h-9">
        <rect x="22" y="12" width="20" height="40" rx="2" />
        <line x1="22" y1="22" x2="42" y2="22" />
        <line x1="22" y1="42" x2="42" y2="42" />
        <circle cx="32" cy="32" r="4" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Bottle It & Go',
    body: 'Your custom blend, hand-poured into your chosen vessel and labeled with your name. Wear it home.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-9 h-9">
        <rect x="26" y="6" width="12" height="10" rx="1" />
        <line x1="22" y1="16" x2="42" y2="16" strokeWidth="1.6" />
        <path d="M18 28 Q18 22 24 20 L40 20 Q46 22 46 28 L46 54 Q46 58 42 58 L22 58 Q18 58 18 54 Z" />
        <line x1="22" y1="40" x2="42" y2="40" strokeDasharray="2 2" />
      </svg>
    ),
  },
]

export function HowItWorks() {
  return (
    <section className="bg-lav-100 py-20 md:py-28 lg:py-32 relative">
      <div className="container-fsny">
        <AnimateOnScroll className="max-w-2xl mb-20">
          <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-700 mb-4">
            The Process
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal font-medium leading-[1.05]">
            Three simple steps to <span className="italic text-lav-700">your scent</span>.
          </h2>
        </AnimateOnScroll>

        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Connecting dashed line */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-12 left-[16%] right-[16%] border-t border-dashed border-lav-300"
          />

          {steps.map((step, i) => (
            <AnimateOnScroll key={step.num} delay={i * 0.15} className="relative bg-cream">
              <div className="text-center lg:text-left">
                <div className="inline-flex w-24 h-24 rounded-full bg-lav-50 border border-lav-200 items-center justify-center text-lav-700 mx-auto lg:mx-0 mb-6 relative">
                  {step.icon}
                  <span className="absolute -top-2 -right-2 w-9 h-9 rounded-full bg-lav-700 text-white font-display text-base font-medium flex items-center justify-center">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-heading text-2xl text-charcoal mb-4">{step.title}</h3>
                <p className="font-body text-base text-stone leading-relaxed max-w-xs mx-auto lg:mx-0">
                  {step.body}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll delay={0.5} className="text-center mt-16">
          <Link
            href="/book"
            className="group inline-flex items-center gap-3 bg-lav-700 text-white font-label text-[11px] tracking-[0.28em] uppercase px-10 py-5 hover:bg-lav-900 transition"
          >
            Book Your Experience
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
