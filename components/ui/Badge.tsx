import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

type Variant = 'category' | 'new' | 'bestseller' | 'status' | 'gold'

const variants: Record<Variant, string> = {
  category: 'bg-lav-50 text-lav-700 border border-lav-200',
  new: 'bg-botanical text-white',
  bestseller: 'bg-gold text-charcoal',
  status: 'bg-lav-100 text-lav-700',
  gold: 'bg-cream text-charcoal border border-gold/40',
}

export function Badge({
  children,
  variant = 'category',
  className,
}: {
  children: ReactNode
  variant?: Variant
  className?: string
}) {
  return (
    <span
      className={cn(
        'font-label text-[10px] tracking-[0.2em] uppercase font-medium px-2.5 py-1 rounded-full inline-block',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
