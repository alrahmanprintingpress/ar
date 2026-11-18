'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/lib/store'

const features = [
  'MOQ from 50 pieces',
  'Quotes within 24 hours',
  'Custom labels & packaging',
  'Nationwide delivery',
  'Tiered volume discounts up to 22%',
  'Net-30 terms for repeat clients',
]

const specRows = [
  { label: 'Garment', value: 'T-Shirts & Polos' },
  { label: 'Capacity', value: '1,000+ pcs / day' },
  { label: 'Turnaround', value: '7–10 days standard' },
  { label: 'Sampling', value: 'Free digital mockup' },
]

export default function B2bBanner() {
  const navigate = useAppStore((s) => s.navigate)

  return (
    <section aria-label="Corporate and bulk orders" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-card via-card to-primary/10 p-8 lg:p-12"
        >
          <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/20 blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <div>
              <Badge className="bg-primary text-primary-foreground">FOR BUSINESS</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase lg:text-4xl">
                Corporate &amp; Bulk Orders
              </h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Uniforms, event merch, brand drops — engineered at scale. Dedicated account
                manager, tiered pricing, and custom neck labels &amp; hang tags.
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-background/70 p-6 backdrop-blur">
              <div className="divide-y divide-white/10">
                {specRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-3 text-sm">
                    <span className="text-muted-foreground">{row.label}</span>
                    <span className="font-medium">{row.value}</span>
                  </div>
                ))}
              </div>
              <Button
                onClick={() => navigate('quote')}
                className="glow-primary mt-5 w-full font-semibold uppercase tracking-wide"
              >
                Request Bulk Quote
              </Button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Takes 2 minutes • No commitment
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
