import { CheckIcon } from '@/components/ui/Icons'

const items = [
  {
    title: 'Arrive at 65 East 4th Street',
    body: 'Walk into the lavender storefront in the East Village. We will be ready for you at the bar.',
  },
  {
    title: 'Meet your fragrance specialist',
    body: 'Tell us what you love, what you wear, what occasion you have in mind. We listen first, blend second.',
  },
  {
    title: 'Smell, test, and refine',
    body: 'Try as many oils as you like. Build sample blends. Adjust the dosing until your scent is exactly right.',
  },
  {
    title: 'Take home a bottle that\'s yours',
    body: 'A 1oz (30ml) bottle, hand-poured, sealed, and labeled with your name. Refills available anytime.',
  },
]

export function WhatToExpect() {
  return (
    <div>
      <p className="font-label text-[10px] tracking-[0.4em] uppercase text-lav-700 mb-4">
        What to Expect
      </p>
      <h2 className="font-display text-3xl lg:text-4xl text-charcoal font-medium mb-8 leading-[1.05]">
        Your hour at the bar.
      </h2>
      <ol className="space-y-6">
        {items.map((item, i) => (
          <li key={item.title} className="flex gap-5">
            <span className="shrink-0 inline-flex w-9 h-9 rounded-full bg-lav-700 text-white items-center justify-center">
              <CheckIcon />
            </span>
            <div>
              <p className="font-display text-xl text-charcoal mb-1">
                <span className="font-note italic text-lav-500 text-base mr-2">0{i + 1}.</span>
                {item.title}
              </p>
              <p className="font-body text-sm text-stone leading-relaxed">{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
