import Link from 'next/link'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import { CheckIcon, ArrowRight } from '@/components/ui/Icons'
import { BotanicalSprig } from '@/components/ui/BotanicalSprig'

const bullets = [
  '60–90 minute private sessions',
  'Beginners welcome — no fragrance experience needed',
  'Take home a 1oz bottle, labeled with your name',
  'From $65 per session',
]

export function BookingCTA() {
  return (
    <section className="bg-lav-700 text-white relative overflow-hidden">
      <BotanicalSprig className="absolute -right-12 top-0 h-full w-auto opacity-[0.10]" />
      <BotanicalSprig className="absolute -left-16 bottom-0 h-2/3 w-auto opacity-[0.08] rotate-180" />

      <div className="container-fsny py-20 md:py-28 lg:py-36 relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
          <AnimateOnScroll>
            <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-200 mb-5">
              Reserve Your Visit
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-cream font-medium leading-[1.02] mb-8">
              Reserve your <em className="not-italic font-display italic text-gold">fragrance</em> experience.
            </h2>
            <ul className="space-y-3 mb-10 max-w-md">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 font-body text-base text-lav-100/90">
                  <span className="mt-1.5 inline-flex w-5 h-5 rounded-full bg-cream/15 items-center justify-center text-cream shrink-0">
                    <CheckIcon className="w-3 h-3" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/book"
                className="group inline-flex items-center justify-center gap-3 bg-cream text-lav-900 font-label text-[11px] tracking-[0.28em] uppercase px-10 py-5 hover:bg-white transition"
              >
                Book Your Session
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="tel:+12122548950"
                className="inline-flex items-center justify-center gap-2 border border-cream/40 text-cream font-label text-[11px] tracking-[0.28em] uppercase px-10 py-5 hover:bg-cream/10 transition"
              >
                Call 212-254-8950
              </a>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.2} className="hidden lg:block">
            <div className="relative max-w-sm ml-auto">
              <div className="border border-cream/20 p-8 backdrop-blur-sm bg-lav-900/20">
                <p className="font-note italic text-lg text-lav-100 leading-relaxed">
                  "We don't sell perfume. We compose it — with you, in real time, in the room."
                </p>
                <div className="mt-6 pt-6 border-t border-cream/20">
                  <p className="font-display text-base text-cream">Vahid · Studio Owner</p>
                  <p className="font-label text-[10px] tracking-[0.25em] uppercase text-lav-200 mt-1">
                    32 years at the bench
                  </p>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
