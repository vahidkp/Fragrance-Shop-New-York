'use client'
import Image from 'next/image'
import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { ScentTag } from '@/components/ui/ScentTag'
import { useCartStore } from '@/lib/store/cart'
import type { Product } from '@/lib/data/products'
import { CheckIcon } from '@/components/ui/Icons'

export function ProductCard({
  product,
  onQuickView,
}: {
  product: Product
  onQuickView: (p: Product) => void
}) {
  const [adding, setAdding] = useState(false)
  const addItem = useCartStore((s) => s.addItem)

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setAdding(true)
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      category: product.categoryLabel,
    })
    setTimeout(() => setAdding(false), 1100)
  }

  return (
    <article className="group bg-white border border-lav-100 hover:border-lav-300 transition-all duration-300 relative">
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {product.isNew && <Badge variant="new">New</Badge>}
        {product.isBestSeller && <Badge variant="bestseller">Bestseller</Badge>}
      </div>

      <button
        type="button"
        onClick={() => onQuickView(product)}
        className="block relative aspect-[4/5] overflow-hidden w-full bg-lav-50"
        aria-label={`Quick view ${product.title}`}
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition" />
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 bg-cream text-lav-700 font-label text-[10px] tracking-[0.25em] uppercase px-4 py-2 transition-all duration-300">
          Quick View
        </span>
      </button>

      <div className="p-5">
        <p className="font-label text-[10px] tracking-[0.25em] uppercase text-stone mb-1.5">
          {product.categoryLabel}
        </p>
        <h3 className="font-heading text-lg text-charcoal mb-2.5 leading-tight">
          {product.title}
        </h3>
        {product.topNotes.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4 min-h-[26px]">
            {product.topNotes.slice(0, 2).map((n) => (
              <ScentTag key={n} note={n} />
            ))}
          </div>
        )}
        <div className="flex items-center justify-between pt-3 border-t border-lav-100">
          <span className="font-display text-xl text-lav-700 font-semibold">
            ${product.price}
          </span>
          <button
            onClick={handleAdd}
            disabled={adding}
            className={`font-label text-[10px] tracking-[0.25em] uppercase px-4 py-2.5 transition-all duration-300 inline-flex items-center gap-1.5
              ${adding ? 'bg-botanical text-white' : 'bg-charcoal text-cream hover:bg-lav-700'}`}
          >
            {adding ? (
              <>
                <CheckIcon className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              'Add to Bag'
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
