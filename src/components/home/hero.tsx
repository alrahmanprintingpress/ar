'use client'

import Image from 'next/image'
import { motion, type Variants } from 'framer-motion'
import { Building2, Gauge, Gem, PenTool, ShoppingBag } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { IMAGE_VERSION } from '@/lib/constants'
import { useAppStore } from '@/lib/store'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

const trustChips = [
  { icon: Gauge, label: '1000+ Daily Capacity' },
  { icon: Gem, label: 'Premium Fabrics' },
  { icon: PenTool, label: 'In-House Design Studio' },
]

export default function Hero() {
  const navigate = useAppStore((s) => s.navigate)

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background py-12 sm:py-16 lg:py-20">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <motion.div variants={fadeUp}>
              <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary">
                AL-RAHMAN PRINTING PRESS — EST. 2012 LAHORE
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Custom Apparel, Printed Right.
              <span className="block text-ink-gradient">From One Tee to 10,000.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg"
            >
              From a single custom tee to 10,000-piece corporate runs — screen printing,
              sublimation &amp; DTF under one roof. Premium fabrics, factory-direct pricing.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" onClick={() => navigate('quote')} className="font-semibold">
                <Building2 aria-hidden="true" />
                Order Bulk (Business)
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('store')}
                className="font-semibold"
              >
                <ShoppingBag aria-hidden="true" />
                Shop Retail
              </Button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              {trustChips.map((chip) => (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground shadow-sm"
                >
                  <chip.icon aria-hidden="true" className="size-3.5 text-primary" />
                  {chip.label}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div variants={fadeUp}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <Image
                src={`/images/hero.png${IMAGE_VERSION}`}
                alt="Al-Rahman Printing Press factory floor lit by warm orange press lights"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-lg border border-border bg-card/95 px-3 py-2 text-xs font-semibold shadow-sm">
                <Gauge aria-hidden="true" className="size-4 text-primary" />
                1000+ pieces / day
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
