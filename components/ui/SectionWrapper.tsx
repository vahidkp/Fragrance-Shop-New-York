import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

type Bg = 'cream' | 'warm' | 'lav-50' | 'lav-100' | 'lav-700' | 'lav-900' | 'white' | 'charcoal'

const bgMap: Record<Bg, string> = {
  cream: 'bg-cream',
  warm: 'bg-warm',
  'lav-50': 'bg-lav-50',
  'lav-100': 'bg-lav-100',
  'lav-700': 'bg-lav-700 text-white',
  'lav-900': 'bg-lav-900 text-cream',
  white: 'bg-white',
  charcoal: 'bg-charcoal text-cream',
}

export function SectionWrapper({
  children,
  bg = 'cream',
  id,
  className,
  containerClassName,
  padded = true,
}: {
  children: ReactNode
  bg?: Bg
  id?: string
  className?: string
  containerClassName?: string
  padded?: boolean
}) {
  return (
    <section
      id={id}
      className={cn(
        bgMap[bg],
        padded && 'py-16 md:py-24 lg:py-32',
        'relative overflow-hidden',
        className,
      )}
    >
      <div className={cn('container-fsny relative', containerClassName)}>{children}</div>
    </section>
  )
}
