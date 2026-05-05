'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { ScentTag } from '@/components/ui/ScentTag'
import { useCartStore } from '@/lib/store/cart'
import type { Product } from '@/lib/data/products'
import { CheckIcon } from '@/components/ui/Icons'

export function ProductCard({ product }: { product: Product }) {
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

  const href = `/shop/${product.slug}`

  return (
    <article className="group bg-white border border-lav-100 hover:border-lav-300 transition-all duration-300 relative flex flex-col h-full">
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {product.isNew && <Badge variant="new">New</Badge>}
        {product.isBestSeller && <Badge variant="bestseller">Bestseller</Badge>}
      </div>

      <Link
        href={href}
        className="block relative aspect-[4/5] overflow-hidden w-full bg-lav-50"
        aria-label={`View ${product.title}`}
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
          Buy Now
        </span>
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <p className="font-label text-[10px] tracking-[0.25em] uppercase text-stone mb-1.5">
          {product.categoryLabel}
        </p>
        <Link href={href} className="block">
          <h3 className="font-heading text-lg text-charcoal mb-2.5 leading-tight hover:text-lav-700 transition-colors">
            {product.title}
          </h3>
        </Link>
        {product.topNotes.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4 min-h-[26px]">
            {product.topNotes.slice(0, 2).map((n) => (
              <ScentTag key={n} note={n} />
            ))}
          </div>
        )}
        <div className="mt-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-lav-100">
          <span className="font-display text-xl text-lav-700 font-semibold">
            ${product.price}
          </span>
          <button
            onClick={handleAdd}
            disabled={adding}
            className={`font-label text-[10px] tracking-[0.25em] uppercase px-4 py-2.5 transition-all duration-300 inline-flex items-center justify-center gap-1.5 whitespace-nowrap w-full sm:w-auto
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
