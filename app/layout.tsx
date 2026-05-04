import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Serif_Display, Jost, Montserrat, Playfair_Display } from 'next/font/google'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/shop/CartDrawer'
import '@/styles/tokens.css'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})
const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-heading',
  display: 'swap',
})
const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-label',
  display: 'swap',
})
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['italic'],
  variable: '--font-note',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://fragranceshopnewyork.com'),
  title: {
    default: 'Fragrance Shop New York — Create Your Custom Scent · Est. 1992',
    template: '%s | Fragrance Shop New York',
  },
  description:
    "New York's original custom perfume studio since 1992. Create your own signature scent in the East Village — 200+ fragrance oils, expert guidance, your bottle to keep.",
  keywords: ['custom perfume NYC', 'fragrance shop East Village', 'perfume blending NYC', 'fragrance shop new york'],
  openGraph: {
    title: 'Fragrance Shop New York — Create Your Custom Scent',
    description: "New York's original custom perfume studio since 1992.",
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontVars = [
    cormorant.variable,
    dmSerif.variable,
    jost.variable,
    montserrat.variable,
    playfair.variable,
  ].join(' ')

  return (
    <html lang="en" className={fontVars}>
      <body className="bg-cream font-body text-charcoal antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  )
}
