import { notFound } from 'next/navigation'
import { PRODUCTS } from '@/lib/data/products'
import { ProductDetail } from '@/components/shop/ProductDetail'

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const product = PRODUCTS.find((p) => p.slug === params.slug)
  if (!product) return { title: 'Fragrance not found' }
  return {
    title: `${product.title} — ${product.categoryLabel}`,
    description: product.description,
  }
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = PRODUCTS.find((p) => p.slug === params.slug)
  if (!product) notFound()
  const related = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category,
  ).slice(0, 4)
  const fallback = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4)
  return <ProductDetail product={product} related={related.length ? related : fallback} />
}
