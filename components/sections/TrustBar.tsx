import { SparkIcon } from '@/components/ui/Icons'

const items = [
  'Est. 1992',
  '200+ Fragrance Oils',
  'East Village, NYC',
  'Open Daily 12–7pm',
  '5,000+ Custom Blends',
  'Beginner Friendly',
  'Apothecary & Aromatherapy',
  'One-on-one Guidance',
]

export function TrustBar() {
  const doubled = [...items, ...items]
  return (
    <div className="bg-lav-100 border-y border-lav-200 py-3.5 overflow-hidden">
      <div className="marquee-track items-center">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-label text-[10px] tracking-[0.35em] uppercase text-lav-900 px-8 flex items-center gap-8 whitespace-nowrap"
          >
            {item}
            <SparkIcon className="text-gold w-3 h-3" />
          </span>
        ))}
      </div>
    </div>
  )
}
