import Link from 'next/link'

export function Footer() {
  return (
    <footer className="relative bg-cream overflow-hidden border-t border-lav-100">
      {/* Botanical scatter at top */}
      <svg
        aria-hidden
        viewBox="0 0 1400 100"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-20 text-lav-300/55"
      >
        {Array.from({ length: 44 }).map((_, i) => {
          const x = (i / 44) * 1400 + Math.sin(i * 1.3) * 28
          const y = 18 + (i % 5) * 14
          return (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx={2 + (i % 3)}
              ry={1.2 + (i % 2)}
              fill="currentColor"
              opacity={0.4 + (i % 4) * 0.14}
              transform={`rotate(${i * 17} ${x} ${y})`}
            />
          )
        })}
      </svg>

      <div className="container-fsny py-20 md:py-28 lg:py-32 relative">
        <div className="text-center">
          <h2 className="font-display text-charcoal font-medium leading-[0.95] tracking-[0.01em] text-[64px] sm:text-[100px] lg:text-[160px] xl:text-[200px]">
            Fragrance Shop
          </h2>
          <p className="font-display italic text-lav-700 text-xl md:text-2xl lg:text-3xl mt-2">
            New York · Est. 1992
          </p>

          {/* Quick links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-10">
            {[
              ['Home', '/'],
              ['Fragrances', '/shop'],
              ['Book a Session', '/book'],
              ['Visit Us', '/#find-us'],
              ['Gift Cards', '/#gift-cards'],
            ].map(([label, href]) => (
              <Link
                key={label as string}
                href={href as string}
                className="font-label text-[10px] tracking-[0.28em] uppercase text-stone hover:text-lav-700 transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Thin legal strip */}
      <div className="border-t border-lav-100">
        <div className="container-fsny py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-label text-[10px] tracking-[0.25em] uppercase text-stone/80">
            © {new Date().getFullYear()} Fragrance Shop New York · All rights reserved
          </p>
          <div className="flex gap-6">
            <Link href="#" className="font-label text-[10px] tracking-[0.25em] uppercase text-stone/80 hover:text-lav-700 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="font-label text-[10px] tracking-[0.25em] uppercase text-stone/80 hover:text-lav-700 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
