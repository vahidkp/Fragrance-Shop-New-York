'use client'
import { useState } from 'react'
import { CheckIcon } from '@/components/ui/Icons'
import { Badge } from '@/components/ui/Badge'

const sessions = [
  {
    id: 'personal',
    title: 'Personal Session',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-7 h-7">
        <circle cx="16" cy="11" r="5" /><path d="M6 28 Q6 19 16 19 Q26 19 26 28" />
      </svg>
    ),
    duration: '60 min',
    people: '1 person',
    price: 65,
    highlights: ['Full one-on-one guidance', 'Up to 3 sample blends', 'One 1oz bottle to keep'],
    tag: '',
  },
  {
    id: 'duo',
    title: 'Duo Session',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-7 h-7">
        <circle cx="11" cy="11" r="4" /><circle cx="22" cy="13" r="4" />
        <path d="M3 28 Q3 20 11 20 Q15 20 17 22" /><path d="M14 28 Q14 21 22 21 Q29 21 29 28" />
      </svg>
    ),
    duration: '75 min',
    people: '2 people',
    price: 110,
    highlights: ['Guided for two', 'Each person blends their own', 'Two bottles to keep'],
    tag: 'Most Popular',
  },
  {
    id: 'group',
    title: 'Group Experience',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-7 h-7">
        <circle cx="9" cy="11" r="3.5" /><circle cx="16" cy="9" r="3.5" /><circle cx="23" cy="11" r="3.5" />
        <path d="M2 26 Q2 18 9 18 Q11 18 12 19" />
        <path d="M9 26 Q9 17 16 17 Q23 17 23 26" />
        <path d="M20 26 Q20 19 23 18 Q30 18 30 26" />
      </svg>
    ),
    duration: '90 min',
    people: '3–6 people',
    price: 55,
    priceUnit: '/person',
    highlights: ['Perfect for events', 'Each person blends their own', 'Bachelorettes & birthdays'],
    tag: 'Best for Events',
  },
]

export function SessionTypeSelector({ onSelect }: { onSelect?: (id: string) => void }) {
  const [selected, setSelected] = useState<string>('duo')
  const select = (id: string) => {
    setSelected(id)
    onSelect?.(id)
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {sessions.map((s) => (
        <button
          key={s.id}
          onClick={() => select(s.id)}
          className={`text-left border rounded-sm p-7 transition-all duration-300 relative group bg-white
            ${selected === s.id
              ? 'border-lav-700 shadow-lg ring-1 ring-lav-700/20 -translate-y-1'
              : 'border-lav-200 hover:border-lav-500 hover:shadow-md hover:-translate-y-0.5'}`}
        >
          {s.tag && (
            <span className="absolute -top-3 left-6">
              <Badge variant={s.id === 'duo' ? 'bestseller' : 'new'}>{s.tag}</Badge>
            </span>
          )}
          <div className={`w-14 h-14 rounded-full ${selected === s.id ? 'bg-lav-100 text-lav-700' : 'bg-lav-50 text-lav-700'} flex items-center justify-center mb-5 transition-colors`}>
            {s.icon}
          </div>
          <h3 className="font-heading text-2xl text-charcoal mb-1">{s.title}</h3>
          <p className="font-label text-[10px] tracking-[0.25em] uppercase text-stone mb-4">
            {s.people} · {s.duration}
          </p>
          <p className="font-display text-3xl text-lav-700 font-semibold mb-5 leading-none">
            From ${s.price}
            {s.priceUnit && <span className="font-body text-base text-stone font-light">{s.priceUnit}</span>}
          </p>
          <ul className="space-y-2 mb-2">
            {s.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 font-body text-sm text-stone">
                <span className="text-lav-700 mt-0.5 shrink-0">
                  <CheckIcon />
                </span>
                {h}
              </li>
            ))}
          </ul>
          <div
            className={`absolute bottom-5 right-5 w-7 h-7 rounded-full flex items-center justify-center transition-all
              ${selected === s.id ? 'bg-lav-700 text-white' : 'bg-cream border border-lav-200 text-transparent'}`}
          >
            <CheckIcon className="w-4 h-4" />
          </div>
        </button>
      ))}
    </div>
  )
}
