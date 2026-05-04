import { Hero } from '@/components/sections/Hero'
import { FragranceDifference } from '@/components/sections/FragranceDifference'
import { SessionMosaic } from '@/components/sections/SessionMosaic'
import { ScentFamilies } from '@/components/sections/ScentFamilies'
import { Promo } from '@/components/sections/Promo'
import { Newsletter } from '@/components/sections/Newsletter'

export const metadata = {
  title: 'Create Your Custom Perfume | Fragrance Shop New York',
  description:
    "New York's original custom perfume studio since 1992. Book a scent session in the East Village — 200+ fragrance oils, expert guidance, your bottle to keep.",
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <FragranceDifference />
      <SessionMosaic />
      <ScentFamilies />
      <Promo />
      <Newsletter />
    </>
  )
}
