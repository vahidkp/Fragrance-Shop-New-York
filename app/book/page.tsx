'use client'
import { useState } from 'react'
import { BookHero } from '@/components/booking/BookHero'
import { SessionTypeSelector } from '@/components/booking/SessionTypeSelector'
import { BookingForm } from '@/components/booking/BookingForm'
import { WhatToExpect } from '@/components/booking/WhatToExpect'
import { FAQAccordion } from '@/components/booking/FAQAccordion'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import { Testimonials } from '@/components/sections/Testimonials'

export default function BookPage() {
  const [sessionType, setSessionType] = useState<string>('duo')

  return (
    <>
      <BookHero />

      {/* Session selector */}
      <section className="bg-warm py-20 md:py-28">
        <div className="container-fsny">
          <AnimateOnScroll className="mb-12">
            <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-700 mb-4">
              Step 01
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal font-medium leading-[1.05]">
              Choose your <span className="italic text-lav-700">experience</span>.
            </h2>
          </AnimateOnScroll>
          <SessionTypeSelector onSelect={setSessionType} />
        </div>
      </section>

      {/* Booking form */}
      <section id="book-form" className="bg-cream py-20 md:py-28">
        <div className="container-fsny max-w-4xl">
          <AnimateOnScroll className="mb-10 text-center">
            <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-700 mb-4">
              Step 02
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal font-medium leading-[1.05]">
              Pick a date <span className="italic text-lav-700">& time</span>.
            </h2>
          </AnimateOnScroll>
          <BookingForm sessionType={sessionType} />
        </div>
      </section>

      {/* What to Expect + FAQ */}
      <section id="faq" className="bg-lav-50 py-20 md:py-28">
        <div className="container-fsny">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <AnimateOnScroll>
              <WhatToExpect />
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.15}>
              <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-700 mb-4">
                Got questions?
              </p>
              <h2 className="font-display text-3xl lg:text-4xl text-charcoal font-medium mb-8 leading-[1.05]">
                Frequently asked.
              </h2>
              <FAQAccordion />
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Gift CTA */}
      <section className="bg-warm py-16">
        <div className="container-fsny">
          <div className="bg-cream border border-lav-200 px-8 py-10 lg:px-12 lg:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full bg-lav-100 text-lav-700 flex items-center justify-center text-2xl shrink-0">
                ✦
              </div>
              <div>
                <h3 className="font-display text-2xl text-charcoal mb-1">
                  Gifting this experience?
                </h3>
                <p className="font-body text-sm text-stone">
                  Buy a gift card — recipient picks their session type, no expiry, instantly delivered.
                </p>
              </div>
            </div>
            <a
              href="/#gift-cards"
              className="shrink-0 bg-lav-700 text-white font-label text-[11px] tracking-[0.28em] uppercase px-7 py-4 hover:bg-lav-900 transition whitespace-nowrap"
            >
              Buy a Gift Card →
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
