'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useCartStore } from '@/lib/store/cart'
import { MobileNav } from './MobileNav'
import { CartIcon, HamburgerIcon, SearchIcon } from '@/components/ui/Icons'
import { cn } from '@/lib/utils'

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Fragrances' },
  { href: '/book', label: 'Book a Session' },
  { href: '/#find-us', label: 'Visit Us' },
]

const ProfileIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"
    strokeLinecap="round" strokeLinejoin="round" className={cn('w-[18px] h-[18px]', className)} aria-hidden>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
)

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const cartCount = useCartStore((s) => s.items.reduce((acc, i) => acc + i.qty, 0))
  const openCart = useCartStore((s) => s.openCart)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed z-50 transition-all duration-500 ease-out',
          scrolled
            ? 'top-2 left-4 right-4 sm:left-8 sm:right-8 bg-white/95 backdrop-blur-md shadow-sm rounded-sm'
            : 'top-4 left-4 right-4 sm:left-8 sm:right-8 bg-white shadow-md rounded-sm',
        )}
      >
        <div className="px-5 lg:px-8">
          <div className="flex items-center justify-between h-[60px] sm:h-[68px]">
            {/* Left: Hamburger + SHOP label */}
            <div className="flex-1 flex items-center">
              <button
                onClick={() => setMobileOpen(true)}
                className="flex items-center gap-4 text-[#8a8178] hover:text-[#a5845c] transition-colors"
                aria-label="Open menu"
              >
                <div className="flex flex-col gap-[4px] w-5">
                  <span className="h-[1px] w-full bg-current block"></span>
                  <span className="h-[1px] w-full bg-current block"></span>
                  <span className="h-[1px] w-full bg-current block"></span>
                </div>
                <span className="font-label text-[11px] tracking-[0.2em] uppercase hidden sm:inline text-[#a5845c] font-medium pt-0.5">
                  Shop
                </span>
              </button>
            </div>

            {/* Center: Logo */}
            <div className="flex-[2] sm:flex-1 flex justify-center">
              <Link href="/" className="flex flex-col items-center leading-none group text-center">
                <span className="font-display text-[18px] sm:text-[22px] tracking-[0.02em] text-charcoal group-hover:text-lav-700 transition-colors whitespace-nowrap">
                  Fragrance Shop
                </span>
                <span className="font-note italic text-[9px] sm:text-[10px] tracking-[0.22em] text-stone mt-0.5 whitespace-nowrap hidden sm:block">
                  New York · Est. 1992
                </span>
              </Link>
            </div>

            {/* Right: Account + Search + Cart */}
            <div className="flex-1 flex items-center justify-end gap-3 sm:gap-5">
              <button
                className="hidden sm:flex text-[#8a8178] hover:text-[#a5845c] transition-colors"
                aria-label="Account"
              >
                <ProfileIcon className="w-[19px] h-[19px]" />
              </button>
              <button
                className="hidden sm:flex text-[#8a8178] hover:text-[#a5845c] transition-colors"
                aria-label="Search"
              >
                <SearchIcon className="w-[18px] h-[18px]" />
              </button>
              <button
                onClick={openCart}
                className="relative text-[#8a8178] hover:text-[#a5845c] transition-colors"
                aria-label="Cart"
              >
                <CartIcon className="w-[18px] h-[18px]" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-[16px] px-1 bg-[#a5845c] text-white text-[9px] font-label rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
