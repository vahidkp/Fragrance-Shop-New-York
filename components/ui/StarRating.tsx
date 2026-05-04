export function StarRating({ score = 5, count }: { score?: number; count?: string }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            viewBox="0 0 20 20"
            fill={i < score ? '#C9A96E' : 'none'}
            stroke="#C9A96E"
            strokeWidth="1.5"
            className="w-3.5 h-3.5"
            aria-hidden
          >
            <path d="M10 1.5l2.61 5.29L18.5 7.65l-4.25 4.14 1 5.86L10 14.85l-5.25 2.8 1-5.86L1.5 7.65l5.89-.86L10 1.5z" />
          </svg>
        ))}
      </div>
      {count && <span className="font-body text-xs text-stone ml-1">({count})</span>}
    </div>
  )
}
