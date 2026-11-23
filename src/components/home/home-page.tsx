'use client'

import type { Product } from '@/lib/types'

import Hero from './hero'
import TrustBar from './trust-bar'
import Services from './services'
import Portfolio from './portfolio'
import Process from './process'
import B2bBanner from './b2b-banner'
import RetailPreview from './retail-preview'
import Testimonials from './testimonials'
import CeoMessage from './ceo-message'
import CtaBanner from './cta-banner'

export default function HomePage({ products }: { products: Product[] }) {
  return (
    <main>
      <Hero />
      <TrustBar />
      <Services />
      <Portfolio />
      <Process />
      <B2bBanner />
      <RetailPreview products={products} />
      <CeoMessage />
      <Testimonials />
      <CtaBanner />
    </main>
  )
}
