'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    q: 'Do I need any fragrance experience?',
    a: 'None at all. Our specialists guide you through every step. Most of our customers have never blended a fragrance before — and most leave saying it was the best hour they spent in NYC.',
  },
  {
    q: 'How long does a session take?',
    a: 'Personal sessions run about 60 minutes. Duo sessions take 75 minutes. Group experiences run 90 minutes. We do not rush — you have the room until your blend is right.',
  },
  {
    q: 'What do I take home?',
    a: 'A 1oz (30ml) bottle of your custom blend, hand-poured and labeled with your name. Additional sizes (5ml travel, 50ml refill) available for purchase at checkout.',
  },
  {
    q: 'Can I walk in without an appointment?',
    a: 'Walk-ins are welcome when space is available, but we strongly recommend booking to guarantee your slot — especially on weekends and during the holidays.',
  },
  {
    q: 'What is your cancellation policy?',
    a: 'Cancel or reschedule up to 24 hours before your session with no charge. Late cancellations may be charged a $20 fee.',
  },
  {
    q: 'How much does it cost?',
    a: 'Personal sessions start at $65. Duo sessions from $110 (two people). Groups from $55 per person, minimum 3 guests. Pricing includes one custom 1oz bottle per person.',
  },
  {
    q: 'Are children welcome?',
    a: 'Children 10 and up are welcome when accompanied by an adult. It is a wonderful creative activity for families.',
  },
  {
    q: 'Can I book for a bachelorette or birthday?',
    a: 'Absolutely — group experiences are one of our most popular bachelorette and birthday activities in NYC. We can host up to 8 guests per session and arrange light refreshments on request.',
  },
  {
    q: 'Where exactly are you located?',
    a: '65 East 4th Street, between 2nd Avenue and the Bowery, East Village, Manhattan. Take the F to 2nd Ave, the 6 to Astor Place, or the B/D/F/M to Broadway-Lafayette.',
  },
  {
    q: 'Do gift cards cover the full session?',
    a: 'Yes — gift cards can be purchased for any session type and cover the full session cost including the bottle. They never expire.',
  },
]

export function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="divide-y divide-lav-200">
      {faqs.map((faq, i) => {
        const isOpen = open === i
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 py-6 text-left group"
              aria-expanded={isOpen}
            >
              <span className="font-heading text-lg lg:text-xl text-charcoal group-hover:text-lav-700 transition-colors">
                {faq.q}
              </span>
              <span
                className={`text-lav-500 text-2xl font-display leading-none transition-transform duration-300 ${
                  isOpen ? 'rotate-45' : ''
                }`}
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="font-body text-base text-stone leading-relaxed pb-6 border-l-2 border-lav-300 pl-5">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
