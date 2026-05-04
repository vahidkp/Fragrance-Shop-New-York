import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import { ArrowRight } from '@/components/ui/Icons'
import Link from 'next/link'

export function FindUs() {
  return (
    <section id="find-us" className="bg-charcoal text-cream relative">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Map */}
        <div className="relative h-[420px] lg:h-auto bg-lav-900">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.546!2d-73.989!3d40.726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNjUgRSA0dGggU3Q!5e0!3m2!1sen!2sus!4v1700000000000"
            className="absolute inset-0 w-full h-full grayscale-[0.4] contrast-110"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            title="Fragrance Shop New York map"
          />
          <div className="absolute inset-0 bg-lav-900/15 pointer-events-none mix-blend-multiply" />
          {/* Map pin */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full pointer-events-none">
            <div className="bg-lav-700 text-white px-4 py-2 shadow-xl">
              <p className="font-label text-[10px] tracking-[0.25em] uppercase">FSNY · 1992</p>
            </div>
            <div className="w-3 h-3 bg-lav-700 rotate-45 mx-auto -mt-1.5" />
          </div>
        </div>

        {/* Details */}
        <div className="p-10 md:p-16 lg:p-20 flex items-center">
          <AnimateOnScroll className="w-full">
            <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-300 mb-4">
              Find Us
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream font-medium leading-[1.05] mb-8">
              Visit the studio.
            </h2>

            <div className="space-y-6 max-w-md">
              <Detail label="Address">
                <p className="font-body text-lg text-cream">
                  65 East 4th Street
                  <br />
                  <span className="text-lav-200">New York, NY 10003 · East Village</span>
                </p>
                <p className="font-note italic text-sm text-lav-300 mt-1">
                  Between 2nd Avenue & the Bowery
                </p>
              </Detail>

              <Detail label="Hours">
                <p className="font-body text-base text-cream">Open Daily 12:00 — 7:00pm</p>
                <p className="font-note italic text-sm text-lav-300 mt-1">
                  Walk-ins welcome · booking guarantees your slot
                </p>
              </Detail>

              <Detail label="Contact">
                <a
                  href="tel:+12122548950"
                  className="font-display text-2xl text-cream hover:text-lav-200 transition"
                >
                  212·254·8950
                </a>
                <p className="font-note italic text-sm text-lav-300 mt-1">
                  hello@fragranceshopnewyork.com
                </p>
              </Detail>

              <Detail label="Subway">
                <div className="flex flex-wrap gap-2 mt-1">
                  {['F · 2nd Ave', '6 · Astor Pl', 'B/D/F/M · Broadway-Lafayette'].map((s) => (
                    <span
                      key={s}
                      className="font-label text-[10px] tracking-[0.2em] uppercase text-cream border border-lav-300/50 px-3 py-1.5 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </Detail>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Link
                href="/book"
                className="group inline-flex items-center gap-2 bg-cream text-lav-900 font-label text-[11px] tracking-[0.28em] uppercase px-8 py-4 hover:bg-lav-100 transition"
              >
                Plan Your Visit <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="https://maps.google.com/?q=65+East+4th+Street+New+York"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-cream/30 text-cream font-label text-[11px] tracking-[0.28em] uppercase px-8 py-4 hover:bg-cream/10 transition"
              >
                Open in Maps
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="font-label text-[10px] tracking-[0.3em] uppercase text-lav-300 mb-1.5">{label}</p>
      {children}
    </div>
  )
}
