'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const sessions = [
  {
    title: 'Personal Session',
    href: '/book?type=personal',
    image: '/images/fsny_blending_perfume_1777921819723.png',
    aspect: 'aspect-square',
  },
  {
    title: 'Duo Session',
    href: '/book?type=duo',
    image: '/images/fsny_browsing_oils_1777921803954.png',
    aspect: 'aspect-[4/5]',
  },
  {
    title: 'Group Experience',
    href: '/book?type=group',
    image: '/images/fsny_hero_image_1777921770555.png',
    aspect: 'aspect-square',
  },
  {
    title: 'Gift a Session',
    href: '/#gift-cards',
    image: '/images/fsny_product_flatlay_1777921786120.png',
    aspect: 'aspect-[5/4]',
  },
]

export function SessionMosaic() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="bg-lav-50 py-20 md:py-28 lg:py-36 relative overflow-hidden">
      <div className="container-fsny">
        <div className="grid grid-cols-12 gap-4 md:gap-6 relative items-center">
          {/* "NEW" label - left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="hidden lg:flex col-span-1 justify-center"
          >
            <p className="font-display text-5xl xl:text-6xl text-lav-700 italic font-medium">
              New
            </p>
          </motion.div>

          {/* Card 1 - top left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="col-span-6 lg:col-span-4 relative"
          >
            <Link href={sessions[0].href} className={`block relative ${sessions[0].aspect} overflow-hidden group`}>
              <Image
                src={sessions[0].image}
                alt={sessions[0].title}
                fill
                sizes="(max-width:1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </Link>
          </motion.div>

          {/* Vertical COLLECTIONS wordmark - center */}
          <div className="hidden lg:flex col-span-2 justify-center items-center relative h-full">
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              className="font-display italic text-charcoal text-[88px] xl:text-[112px] tracking-[0.05em] [writing-mode:vertical-rl] rotate-180 leading-none whitespace-nowrap"
            >
              Sessions
            </motion.span>
          </div>

          {/* Card 2 - top right */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="col-span-6 lg:col-span-4 relative lg:-mt-12"
          >
            <Link href={sessions[1].href} className={`block relative ${sessions[1].aspect} overflow-hidden group`}>
              <Image
                src={sessions[1].image}
                alt={sessions[1].title}
                fill
                sizes="(max-width:1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </Link>
          </motion.div>

          {/* Card 3 - bottom left, offset right */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="col-span-6 lg:col-start-2 lg:col-span-4 relative lg:-mt-8"
          >
            <Link href={sessions[2].href} className={`block relative ${sessions[2].aspect} overflow-hidden group`}>
              <Image
                src={sessions[2].image}
                alt={sessions[2].title}
                fill
                sizes="(max-width:1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </Link>
          </motion.div>

          {/* Card 4 - bottom right */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="col-span-6 lg:col-start-8 lg:col-span-4 relative lg:mt-4"
          >
            <Link href={sessions[3].href} className={`block relative ${sessions[3].aspect} overflow-hidden group`}>
              <Image
                src={sessions[3].image}
                alt={sessions[3].title}
                fill
                sizes="(max-width:1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </Link>
          </motion.div>

          {/* Floating botanical sprig overlay - decorative */}
          <div
            aria-hidden
            className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-[420px] h-[420px] opacity-90"
          >
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <g stroke="#7D9B6A" strokeWidth="0.8" fill="none" opacity="0.7">
                <path d="M100 30 Q90 80 95 130 Q98 160 100 170" />
                <path d="M95 60 Q70 55 55 65" />
                <path d="M97 80 Q120 75 138 85" />
                <path d="M96 100 Q72 100 58 112" />
                <path d="M99 120 Q124 122 142 132" />
              </g>
              {[
                [55, 65],
                [138, 85],
                [58, 112],
                [142, 132],
                [70, 55],
                [120, 75],
              ].map(([x, y], i) => (
                <g key={i} transform={`translate(${x} ${y})`}>
                  <ellipse cx="0" cy="0" rx="3.5" ry="2.2" fill="#FAF7F2" stroke="#9B7FCC" strokeWidth="0.6" />
                  <ellipse cx="-3" cy="-1" rx="3" ry="2" fill="#FAF7F2" stroke="#9B7FCC" strokeWidth="0.6" />
                  <ellipse cx="3" cy="-1" rx="3" ry="2" fill="#FAF7F2" stroke="#9B7FCC" strokeWidth="0.6" />
                </g>
              ))}
            </svg>
          </div>
        </div>

        <div className="mt-16 lg:mt-20 text-center">
          <Link
            href="/book"
            className="inline-flex items-center justify-center bg-charcoal text-cream font-label text-[10px] tracking-[0.3em] uppercase px-9 py-4 hover:bg-lav-700 transition-colors"
          >
            All Sessions
          </Link>
        </div>
      </div>
    </section>
  )
}
