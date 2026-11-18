'use client'

import { motion, type Variants } from 'framer-motion'
import { BadgeCheck, Factory, Truck, Upload, type LucideIcon } from 'lucide-react'

interface Step {
  icon: LucideIcon
  number: string
  title: string
  copy: string
}

const steps: Step[] = [
  {
    icon: Upload,
    number: '01',
    title: 'Send Your Design',
    copy: 'Share your artwork, sketch, or even a reference photo. Our in-house studio polishes it for print — free.',
  },
  {
    icon: BadgeCheck,
    number: '02',
    title: 'Approve Your Sample',
    copy: 'We print a physical sample for approval before mass production. No surprises.',
  },
  {
    icon: Factory,
    number: '03',
    title: 'Mass Production',
    copy: 'Automated carousels print up to 1,000+ pieces a day with per-piece QC.',
  },
  {
    icon: Truck,
    number: '04',
    title: 'QC & Delivery',
    copy: 'Final inspection, neat packing, doorstep delivery nationwide — or pickup from the factory.',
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

export default function Process() {
  return (
    <section id="process" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            How It Works
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase sm:text-4xl">
            From Artwork To Aisle
          </h2>
        </motion.div>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-16 right-16 top-12 hidden border-t border-dashed border-white/10 lg:block"
          />
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map((step) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                className="relative rounded-xl border border-white/10 bg-card/40 p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-2 select-none font-display text-6xl font-bold text-white/10"
                >
                  {step.number}
                </span>
                <div className="relative flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <step.icon aria-hidden="true" className="size-5" />
                </div>
                <h3 className="relative mt-4 font-display text-lg font-bold uppercase">
                  {step.title}
                </h3>
                <p className="relative mt-2 text-sm text-muted-foreground">{step.copy}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
