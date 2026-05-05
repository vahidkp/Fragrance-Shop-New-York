'use client'

const CATEGORIES = [
  { id: 'all', label: 'All Fragrances' },
  { id: 'florals', label: 'Florals' },
  { id: 'earthy', label: 'Earthy' },
  { id: 'food-fruit', label: 'Food & Fruit' },
  { id: 'greens-citrus', label: 'Citrus & Green' },
  { id: 'musks', label: 'Musks' },
  { id: 'special', label: 'Special Editions' },
  { id: 'essential-oils', label: 'Essential Oils' },
] as const

const SORT_OPTIONS = [
  { value: 'popular', label: 'Popular' },
  { value: 'newest', label: 'Newest' },
  { value: 'alpha', label: 'A → Z' },
  { value: 'price-asc', label: 'Price ↑' },
  { value: 'price-desc', label: 'Price ↓' },
] as const

export function FilterBar({
  active,
  sort,
  count,
  onChange,
  onSort,
}: {
  active: string
  sort: string
  count: number
  onChange: (id: string) => void
  onSort: (s: string) => void
}) {
  return (
    <div className="sticky top-[76px] z-30 bg-cream/95 backdrop-blur-md border-b border-lav-100 py-4">
      <div className="container-fsny">
        {/* Row 1: count + categories */}
        <div className="flex items-center gap-6 min-w-0">
          <div className="hidden md:flex flex-col shrink-0">
            <span className="font-label text-[8px] tracking-[0.4em] uppercase text-stone/60 mb-0.5">Showing</span>
            <span className="font-label text-[11px] tracking-[0.2em] uppercase text-charcoal font-medium">
              {count} <span className="text-[10px] text-stone font-normal">Items</span>
            </span>
          </div>

          <div className="hidden md:block w-px h-8 bg-lav-200 shrink-0" />

          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide -mx-2 px-2 py-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onChange(cat.id)}
                className={`font-label text-[10px] tracking-[0.25em] uppercase px-4 py-2.5 rounded-full whitespace-nowrap transition-all
                  ${active === cat.id
                    ? 'bg-lav-700 text-white'
                    : 'bg-cream text-charcoal/80 border border-lav-200 hover:bg-lav-50 hover:text-lav-700'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: sort below filters */}
        <div className="flex items-center justify-between gap-4 mt-3 pt-3 border-t border-lav-100">
          <span className="font-label text-[10px] tracking-[0.25em] uppercase text-stone md:hidden">
            {count} Items
          </span>
          <span className="hidden md:block" aria-hidden />
          <select
            value={sort}
            onChange={(e) => onSort(e.target.value)}
            className="font-label text-[10px] tracking-[0.2em] uppercase text-charcoal bg-cream border border-lav-200 rounded-full px-4 py-2.5 hover:border-lav-500 cursor-pointer focus:outline-none"
          >
            {SORT_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>
                Sort: {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export { CATEGORIES }
