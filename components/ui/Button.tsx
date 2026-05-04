import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'cream'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary:
    'bg-lav-700 text-white hover:bg-lav-900 shadow-sm hover:shadow-md',
  secondary:
    'bg-transparent text-lav-700 border border-lav-300 hover:bg-lav-50',
  ghost:
    'text-lav-700 hover:text-lav-900 hover:bg-lav-50',
  cream:
    'bg-cream text-lav-700 hover:bg-white shadow-sm',
}
const sizes: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-[11px]',
  md: 'px-7 py-3.5 text-xs',
  lg: 'px-10 py-4 text-sm',
}

interface BaseProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

interface AnchorProps extends BaseProps {
  href: string
  external?: boolean
}

type BtnProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    href?: undefined
  }

export function Button(props: AnchorProps | BtnProps) {
  const { variant = 'primary', size = 'md', className, children } = props
  const cls = cn(
    'inline-flex items-center justify-center gap-2 font-label tracking-[0.18em] uppercase font-medium transition-all duration-200 ease-out',
    variants[variant],
    sizes[size],
    className,
  )
  if ('href' in props && props.href) {
    if (props.external) {
      return (
        <a href={props.href} target="_blank" rel="noopener noreferrer" className={cls}>
          {children}
        </a>
      )
    }
    return (
      <Link href={props.href} className={cls}>
        {children}
      </Link>
    )
  }
  const { href, ...rest } = props as BtnProps
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  )
}
