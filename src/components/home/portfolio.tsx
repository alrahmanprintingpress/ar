'use client'

import Image from 'next/image'
import { motion, type Variants } from 'framer-motion'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { IMAGE_VERSION } from '@/lib/constants'
import { useAppStore } from '@/lib/store'

interface PortfolioItem {
  src: string
  title: string
  method: string
  aspect: string
}

const items: PortfolioItem[] = [
  {
    src: `/images/portfolio/screen-print.png${IMAGE_VERSION}`,
    title: 'Neon Nights Tour Merch',
    method: 'Screen Printing',
    aspect: 'aspect-square',
  },
  {
    src: `/images/portfolio/sublimation.png${IMAGE_VERSION}`,
    title: 'City Football Club Kits',
    method: 'Sublimation',
    aspect: 'aspect-[2/3]',
  },
  {
    src: `/images/portfolio/streetwear.png${IMAGE_VERSION}`,
    title: 'Dhaka Street Collective Drop',
    method: 'Screen Printing',
    aspect: 'aspect-[16/10]',
  },
  {
    src: `/images/portfolio/corporate-polo.png${IMAGE_VERSION}`,
    title: 'TechCorp Annual Retreat',
    method: 'Embroidery',
    aspect: 'aspect-[8/7]',
  },
  {
    src: `/images/portfolio/heat-transfer.png${IMAGE_VERSION}`,
    title: 'University Society Hoodies',
    method: 'DTF',
    aspect: 'aspect-[9/16]',
  },
  {
    src: `/images/portfolio/caps.png${IMAGE_VERSION}`,
    title: 'Brew House Staff Caps',
    method: 'Embroidery',
    aspect: 'aspect-[4/5]',
  },
]

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function Portfolio() {
  const navigate = useAppStore((s) => s.navigate)

  return (
    <section id="portfolio" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Past Projects
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Fresh Off The Press
          </h2>
          <p className="mt-4 text-muted-foreground">
            A glimpse of what rolls out of our factory floor every day.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="masonry mt-12"
        >
          {items.map((item) => (
            <motion.div key={item.title} variants={fadeUp} className="masonry-item">
              <figure
                className="group overflow-hidden rounded-xl border border-border bg-card transition hover:border-primary/40 hover:shadow-md"
              >
                <div className={`relative overflow-hidden ${item.aspect}`}>
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-2 p-4">
                  <h3 className="truncate text-sm font-semibold">{item.title}</h3>
                  <Badge
                    variant="secondary"
                    className="shrink-0 border-0 bg-primary/10 text-[10px] text-primary"
                  >
                    {item.method}
                  </Badge>
                </figcaption>
              </figure>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mt-12 flex justify-center"
        >
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate('store')}
            className="font-semibold"
          >
            Shop our retail drops
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
