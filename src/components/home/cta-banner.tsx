'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useAppStore } from '@/lib/store'

export default function CtaBanner() {
  const navigate = useAppStore((s) => s.navigate)

  return (
    <section id="contact-cta" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-2xl border border-white/10"
        >
          <Image
            src="/images/hero.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            aria-hidden="true"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/75" />
          <div aria-hidden="true" className="grid-backdrop absolute inset-0" />

          <div className="relative flex flex-col items-center px-6 py-16 text-center">
            <h2 className="font-display text-3xl font-bold uppercase leading-tight sm:text-4xl lg:text-5xl">
              READY TO PRINT
              <span className="block text-ink-gradient">SOMETHING BOLD?</span>
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Whether it&apos;s 50 pieces for your startup or 10,000 for a national campaign — the
              press is hot and waiting.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                onClick={() => navigate('quote')}
                className="glow-primary font-semibold uppercase tracking-wide"
              >
                Get a Bulk Quote
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('store')}
                className="font-semibold uppercase tracking-wide"
              >
                Shop Retail Drops
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Phone aria-hidden="true" className="size-4 text-primary" />
                +92 300 123 4567
              </span>
              <span className="inline-flex items-center gap-2">
                <MessageCircle aria-hidden="true" className="size-4 text-primary" />
                WhatsApp us anytime
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
