import { cn } from '@/lib/utils'

type Props = { className?: string }

export const CartIcon = ({ className }: Props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
    strokeLinecap="round" strokeLinejoin="round" className={cn('w-5 h-5', className)} aria-hidden>
    <path d="M3 4h2l2.4 12.3a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.5L22 8H6" />
    <circle cx="9" cy="21" r="1.4" /><circle cx="18" cy="21" r="1.4" />
  </svg>
)

export const HamburgerIcon = ({ className }: Props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
    strokeLinecap="round" className={cn('w-5 h-5', className)} aria-hidden>
    <line x1="3" y1="7"  x2="21" y2="7" /><line x1="3" y1="17" x2="21" y2="17" />
  </svg>
)

export const SearchIcon = ({ className }: Props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
    strokeLinecap="round" strokeLinejoin="round" className={cn('w-5 h-5', className)} aria-hidden>
    <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.5" y2="16.5" />
  </svg>
)

export const ArrowRight = ({ className }: Props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"
    strokeLinecap="round" strokeLinejoin="round" className={cn('w-4 h-4', className)} aria-hidden>
    <line x1="4" y1="12" x2="20" y2="12" /><polyline points="14 6 20 12 14 18" />
  </svg>
)

export const PlusIcon = ({ className }: Props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
    strokeLinecap="round" className={cn('w-4 h-4', className)} aria-hidden>
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

export const CheckIcon = ({ className }: Props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={cn('w-4 h-4', className)} aria-hidden>
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

export const SparkIcon = ({ className }: Props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={cn('w-3 h-3', className)} aria-hidden>
    <path d="M12 2 L13.6 9 L20 10.5 L13.6 12 L12 19 L10.4 12 L4 10.5 L10.4 9 Z" />
  </svg>
)

export const PerfumeBottle = ({ className }: Props) => (
  <svg viewBox="0 0 80 100" fill="none" stroke="currentColor" strokeWidth="1.2"
    className={cn('w-12 h-14', className)} aria-hidden>
    <rect x="32" y="6" width="16" height="14" rx="2" />
    <line x1="28" y1="20" x2="52" y2="20" strokeWidth="1.6" />
    <path d="M22 30 Q22 24 28 22 L52 22 Q58 24 58 30 L58 88 Q58 94 52 94 L28 94 Q22 94 22 88 Z" />
    <line x1="28" y1="56" x2="52" y2="56" />
  </svg>
)
