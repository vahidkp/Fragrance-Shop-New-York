'use client'
import Image from 'next/image'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'

export function Newsletter() {
  return (
    <section className="relative bg-lav-50 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/fsny_hero_image_1777921770555.png"
          alt=""
          fill
          aria-hidden
          sizes="100vw"
          className="object-cover opacity-90"
        />
        {/* Warm wash to soften */}
        <div className="absolute inset-0 bg-gradient-to-r from-lav-50/85 via-lav-50/55 to-lav-50/85" />
      </div>

      <div className="container-fsny relative py-24 md:py-32 lg:py-40">
        <AnimateOnScroll className="max-w-xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal font-medium leading-[1.05] mb-3">
            Subscribe Newsletter <span className="font-note italic text-lav-700">&</span>
            <br />
            Get Latest News
          </h2>
          <span aria-hidden className="block w-12 h-px bg-lav-500 mx-auto my-7" />

          <form
            className="flex bg-cream/95 backdrop-blur p-1.5 max-w-md mx-auto shadow-sm"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="Enter Your E-mail"
              className="flex-1 bg-transparent font-body text-sm text-charcoal placeholder:text-stone/70 px-4 py-3 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-charcoal text-cream font-label text-[10px] tracking-[0.3em] uppercase px-7 py-3 hover:bg-lav-700 transition-colors"
            >
              Submit
            </button>
          </form>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
