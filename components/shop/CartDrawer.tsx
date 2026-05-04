'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore } from '@/lib/store/cart'
import { ArrowRight } from '@/components/ui/Icons'

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty } = useCartStore()
  const subtotal = items.reduce((acc, i) => acc + i.price * i.qty, 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-charcoal/40 z-40 backdrop-blur-sm"
            onClick={closeCart}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-cream z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-lav-100">
              <div>
                <p className="font-label text-[10px] tracking-[0.25em] uppercase text-stone">Your Bag</p>
                <h2 className="font-display text-2xl text-charcoal">{items.length} Items</h2>
              </div>
              <button
                onClick={closeCart}
                className="text-stone hover:text-charcoal text-2xl"
                aria-label="Close cart"
              >
                ✕
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="text-center pt-16 px-6">
                  <p className="font-display text-2xl text-charcoal mb-3">Your bag is empty.</p>
                  <p className="font-body text-sm text-stone mb-8">
                    Begin your scent journey — discover our 200+ fragrance oils or book a custom blending session.
                  </p>
                  <div className="flex flex-col gap-3">
                    <Link
                      href="/shop"
                      onClick={closeCart}
                      className="bg-lav-700 text-white font-label text-[11px] tracking-[0.25em] uppercase py-3 hover:bg-lav-900 transition"
                    >
                      Shop Fragrances
                    </Link>
                    <Link
                      href="/book"
                      onClick={closeCart}
                      className="border border-lav-300 text-lav-700 font-label text-[11px] tracking-[0.25em] uppercase py-3 hover:bg-lav-50 transition"
                    >
                      Book a Session
                    </Link>
                  </div>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 border-b border-lav-100 pb-4">
                    <div className="relative w-20 h-24 rounded overflow-hidden shrink-0 bg-lav-50">
                      {item.image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      {item.category && (
                        <p className="font-label text-[9px] tracking-[0.2em] uppercase text-stone mb-1">
                          {item.category}
                        </p>
                      )}
                      <p className="font-heading text-base text-charcoal leading-snug mb-1 truncate">
                        {item.title}
                      </p>
                      <p className="font-display text-base text-lav-700">${item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-3 mt-3">
                        <button
                          onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}
                          className="w-7 h-7 border border-lav-200 text-sm flex items-center justify-center hover:border-lav-500"
                        >
                          −
                        </button>
                        <span className="font-label text-sm">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="w-7 h-7 border border-lav-200 text-sm flex items-center justify-center hover:border-lav-500"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto text-stone hover:text-lav-700 text-[10px] font-label uppercase tracking-[0.2em]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-lav-100 space-y-4 bg-warm">
                <div className="flex justify-between items-baseline">
                  <span className="font-label text-[11px] tracking-[0.2em] uppercase text-stone">Subtotal</span>
                  <span className="font-display text-2xl text-lav-700">${subtotal.toFixed(2)}</span>
                </div>
                <p className="font-body text-xs text-stone">Shipping & taxes calculated at checkout.</p>
                <button className="w-full bg-lav-700 text-white font-label text-xs tracking-[0.25em] uppercase py-4 hover:bg-lav-900 transition-colors flex items-center justify-center gap-2">
                  Checkout <ArrowRight />
                </button>
                <button
                  onClick={closeCart}
                  className="w-full font-label text-[11px] tracking-[0.2em] uppercase text-stone hover:text-lav-700 py-2"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
