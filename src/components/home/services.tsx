'use client'

import { motion, type Variants } from 'framer-motion'
import { Check, Layers, Palette, Zap, type LucideIcon } from 'lucide-react'

import { useAppStore } from '@/lib/store'

interface Service {
  icon: LucideIcon
  title: string
  description: string
  bullets: string[]
}

const services: Service[] = [
  {
    icon: Layers,
    title: 'Screen Printing',
    description:
      'The bulk king. Crisp spot-color prints that survive 50+ washes. Most cost-effective for runs of 500+ pieces.',
    bullets: [
      'Plastisol & water-based inks',
      'Up to 6 spot colors per design',
      'Pantone color matching',
    ],
  },
  {
    icon: Palette,
    title: 'Sublimation Printing',
    description:
      'Edge-to-edge full-color prints bonded into the fabric. Zero cracking, zero fading — built for sportswear.',
    bullets: [
      'All-over print capability',
      'Moisture-wicking poly fabrics',
      'Names & numbers included',
    ],
  },
  {
    icon: Zap,
    title: 'Digital Heat Transfer (DTF)',
    description:
      'Photo-quality full-color transfers with no color limits. Perfect for small runs and complex artwork.',
    bullets: [
      'Unlimited colors, gradients & photos',
      'No minimum order',
      'Works on cotton, poly & blends',
    ],
  },
]

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function Services() {
  const navigate = useAppStore((s) => s.navigate)

  return (
    <section id="services" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            What We Do
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase sm:text-4xl">
            Industrial-Grade Printing Services
          </h2>
          <p className="mt-4 text-muted-foreground">
            Three production-grade methods under one roof — matched to your fabric, artwork and
            quantity. Not sure which fits? Our team will pick the right press for you.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              className="flex h-full flex-col rounded-xl border border-white/10 bg-card p-6 transition hover:border-primary/40 sm:col-span-1"
            >
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <service.icon aria-hidden="true" className="size-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold uppercase">{service.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
              <ul className="mt-4 space-y-2">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => navigate('quote')}
                className="mt-auto pt-6 text-left text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                Get a quote for this method
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
