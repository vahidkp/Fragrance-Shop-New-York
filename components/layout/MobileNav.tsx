'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { navLinks } from './Header'

export function MobileNav({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-charcoal/60 z-50 lg:hidden"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="fixed top-0 left-0 h-full w-[88%] max-w-[340px] bg-cream z-50 flex flex-col p-8 shadow-2xl lg:hidden"
          >
            <div className="mb-12">
              <span className="font-display text-2xl text-charcoal block">Fragrance Shop</span>
              <span className="font-note italic text-[11px] tracking-[0.18em] text-stone mt-0.5 block">
                New York · Est. 1992
              </span>
            </div>

            <nav className="flex flex-col gap-1 flex-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="font-heading text-3xl text-charcoal hover:text-lav-700 transition-colors block py-3 border-b border-lav-100"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <Link
              href="/book"
              onClick={onClose}
              className="w-full text-center bg-lav-700 text-white font-label text-xs tracking-[0.25em] uppercase py-4 mt-8"
            >
              Book a Session
            </Link>

            <p className="font-body text-sm text-stone mt-6 text-center">
              <a href="tel:+12122548950" className="hover:text-lav-700">
                212-254-8950
              </a>
              <span className="mx-2">·</span> Open Daily 12–7pm
            </p>

            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-stone hover:text-charcoal text-2xl"
              aria-label="Close menu"
            >
              ✕
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
