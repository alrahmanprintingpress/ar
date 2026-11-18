'use client'

import Image from 'next/image'
import { motion, type Variants } from 'framer-motion'
import { Building2, Gauge, Gem, PenTool, ShoppingBag } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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
    <section className="relative flex min-h-[88vh] items-center overflow-hidden">
      <Image
        src="/images/hero.png"
        alt="Al-Rahman Printing Press factory floor lit by warm orange press lights"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <motion.div variants={fadeUp}>
          <Badge variant="outline" className="border-primary/40 bg-background/40 text-primary">
            AL-RAHMAN PRINTING PRESS — EST. 2012 LAHORE
          </Badge>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="mt-6 font-display text-5xl font-bold uppercase leading-[0.95] sm:text-6xl lg:text-7xl"
        >
          WE PRINT
          <span className="block text-ink-gradient">BOLD.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg"
        >
          From a single custom tee to 10,000-piece corporate runs — screen printing, sublimation &amp;
          DTF under one roof. Premium fabrics, factory-direct pricing.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button
            size="lg"
            onClick={() => navigate('quote')}
            className="font-semibold uppercase tracking-wide"
          >
            <Building2 aria-hidden="true" />
            Order Bulk (Business)
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => navigate('store')}
            className="font-semibold uppercase tracking-wide"
          >
            <ShoppingBag aria-hidden="true" />
            Shop Retail
          </Button>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
          {trustChips.map((chip) => (
            <span
              key={chip.label}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur"
            >
              <chip.icon aria-hidden="true" className="size-3.5 text-primary" />
              {chip.label}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
