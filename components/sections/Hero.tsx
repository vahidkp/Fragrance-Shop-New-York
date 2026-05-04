'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { fadeUp } from '@/lib/animations'

export function Hero() {
  return (
    <section className="relative pt-32 lg:pt-40 pb-20 lg:pb-24 min-h-[100svh] lg:min-h-[85vh] flex items-center overflow-hidden">
      {/* Full-size Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_storefront_v2.png"
          alt="Fragrance Shop New York storefront"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Subtle global wash to soften the image without muddying it */}
        <div className="absolute inset-0 bg-charcoal/10" />
        {/* Elegant, targeted gradient to ensure text readability on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-transparent w-full md:w-[85%] lg:w-[70%]" />
      </div>

      {/* Content bounded to the left */}
      <div className="relative z-10 w-full flex flex-col h-full justify-center px-4 sm:px-8 lg:px-12 max-w-[1600px] mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="relative max-w-xl"
        >
          <motion.p
            variants={fadeUp}
            className="font-label text-[10px] tracking-[0.32em] uppercase text-cream/90 mb-7"
          >
            Premium Fragrance
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-display font-medium text-cream leading-[0.95] tracking-[-0.01em] text-balance text-[60px] sm:text-[78px] lg:text-[92px] xl:text-[112px]"
          >
            Fragrance W
            <span className="relative inline-block">
              o
              {/* tiny floral decoration inside the 'o' */}
              <span
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[0.3em] h-[0.3em] rounded-full bg-lav-400"
              />
            </span>
            rld
            <br />
            Class
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="font-body text-base lg:text-lg text-cream/80 max-w-md mt-7 mb-9 font-light leading-relaxed"
          >
            Experience the essence of soft futurism through a
            delicate balance of peach, champagne, and velvet musk.
          </motion.p>

          <motion.div variants={fadeUp}>
            <Link
              href="/book"
              className="inline-flex items-center justify-center bg-cream text-charcoal font-label text-[10px] tracking-[0.32em] uppercase px-9 py-4 hover:bg-lav-100 transition-colors duration-300 rounded-md shadow-sm"
            >
              Explore Scent
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Down indicator matched to screenshot */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-20 flex items-center gap-4 text-cream/70"
        >
          <span className="w-10 h-[1px] bg-lav-400 block"></span>
          <span className="font-label text-[10px] tracking-[0.32em] uppercase">
            Scroll Down
          </span>
        </motion.div>
      </div>
    </section>
  )
}
