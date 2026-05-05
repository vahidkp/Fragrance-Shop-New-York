import Link from 'next/link'

const SOCIALS: Array<{ name: string; href: string; path: React.ReactNode }> = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/fragranceshopny',
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com/@fragranceshopny',
    path: (
      <path d="M14 4v9.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.4 2.4 2.1 4.2 4.5 4.5M14 4h2" />
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/fragranceshopny',
    path: (
      <path d="M14 8h2V5h-2.5a2.5 2.5 0 0 0-2.5 2.5V10H9v3h2v8h3v-8h2.4l.6-3H14V8.2c0-.1.1-.2.2-.2H14Z" />
    ),
  },
  {
    name: 'Pinterest',
    href: 'https://pinterest.com/fragranceshopny',
    path: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M11 21c-.4-1.2-.5-2 0-3.5l1.2-4M9.5 10.5c0-2 1.5-3.5 3.5-3.5s3.5 1.3 3.5 3.5-1.5 4-3.5 4c-1 0-1.8-.6-1.8-1.5" />
      </>
    ),
  },
]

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

          {/* Social icons */}
          <div className="mt-10 flex items-center justify-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Fragrance Shop New York on ${s.name}`}
                className="group w-11 h-11 flex items-center justify-center rounded-full border border-lav-200 bg-cream text-lav-700 hover:bg-lav-700 hover:text-cream hover:border-lav-700 transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[18px] h-[18px]"
                  aria-hidden
                >
                  {s.path}
                </svg>
              </a>
            ))}
          </div>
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
