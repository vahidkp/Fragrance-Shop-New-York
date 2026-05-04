import { cn } from '@/lib/utils'

export function BotanicalSprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={cn('text-lav-700', className)}
    >
      {/* center stem */}
      <path d="M60 10 Q60 100 60 195" stroke="currentColor" strokeWidth="1.2" />
      {/* lavender buds */}
      {Array.from({ length: 10 }).map((_, i) => {
        const y = 18 + i * 8
        const r = 5 - i * 0.25
        return (
          <ellipse key={i} cx={60} cy={y} rx={r * 0.9} ry={r * 1.4} fill="currentColor" opacity={0.85 - i * 0.05} />
        )
      })}
      {/* leaves */}
      {[110, 130, 150, 170].map((y, i) => (
        <g key={i}>
          <path
            d={`M60 ${y} Q40 ${y + 5} 25 ${y - 8}`}
            stroke="currentColor"
            strokeWidth="1.1"
            fill="none"
          />
          <path
            d={`M60 ${y + 4} Q80 ${y + 9} 95 ${y - 4}`}
            stroke="currentColor"
            strokeWidth="1.1"
            fill="none"
          />
        </g>
      ))}
    </svg>
  )
}

export function BotanicalDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 24"
      fill="none"
      aria-hidden
      className={cn('text-lav-500', className)}
    >
      <line x1="0" y1="12" x2="170" y2="12" stroke="currentColor" strokeWidth="0.6" />
      <line x1="230" y1="12" x2="400" y2="12" stroke="currentColor" strokeWidth="0.6" />
      <g transform="translate(200,12)">
        <circle r="1.6" fill="currentColor" />
        <ellipse cx="-10" cy="0" rx="2" ry="3" fill="currentColor" opacity="0.7" />
        <ellipse cx="10" cy="0" rx="2" ry="3" fill="currentColor" opacity="0.7" />
        <ellipse cx="-18" cy="0" rx="1.4" ry="2.4" fill="currentColor" opacity="0.5" />
        <ellipse cx="18" cy="0" rx="1.4" ry="2.4" fill="currentColor" opacity="0.5" />
      </g>
    </svg>
  )
}

export function BotanicalWreath({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden fill="none" className={cn('text-lav-500', className)}>
      <circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2
        const x1 = 60 + Math.cos(angle) * 44
        const y1 = 60 + Math.sin(angle) * 44
        const x2 = 60 + Math.cos(angle) * 52
        const y2 = 60 + Math.sin(angle) * 52
        return (
          <g key={i}>
            <ellipse
              cx={(x1 + x2) / 2}
              cy={(y1 + y2) / 2}
              rx="3"
              ry="1.4"
              fill="currentColor"
              opacity="0.7"
              transform={`rotate(${(angle * 180) / Math.PI} ${(x1 + x2) / 2} ${(y1 + y2) / 2})`}
            />
          </g>
        )
      })}
    </svg>
  )
}
