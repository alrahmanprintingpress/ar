'use client'

import { motion } from 'framer-motion'
import { Award, Building2, Gauge, Printer, type LucideIcon } from 'lucide-react'

interface Stat {
  icon: LucideIcon
  value: string
  label: string
}

const stats: Stat[] = [
  { icon: Gauge, value: '1000+', label: 'Pieces printed daily' },
  { icon: Printer, value: '250K+', label: 'Garments delivered' },
  { icon: Building2, value: '500+', label: 'Business clients served' },
  { icon: Award, value: '15+', label: 'Years of print craft' },
]

export default function TrustBar() {
  return (
    <section aria-label="Company statistics" className="border-y border-white/10 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, ease: 'easeOut', delay: index * 0.08 }}
              className="flex flex-col items-center gap-1.5 py-6 text-center"
            >
              <stat.icon aria-hidden="true" className="size-5 text-primary" />
              <span className="font-display text-3xl font-bold text-ink-gradient lg:text-4xl">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
