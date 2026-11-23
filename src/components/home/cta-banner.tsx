'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useAppStore } from '@/lib/store'
import { COMPANY } from '@/lib/constants'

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
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-orange-600 text-primary-foreground"
        >
          <div className="flex flex-col items-center px-6 py-14 text-center sm:py-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to print something bold?
            </h2>
            <p className="mt-4 max-w-2xl text-white/90">
              Whether it&apos;s 50 pieces for your startup or 10,000 for a national campaign — the
              press is hot and waiting.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                onClick={() => navigate('quote')}
                className="bg-white font-semibold text-primary hover:bg-white/90"
              >
                Get a Bulk Quote
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('store')}
                className="border-white/50 bg-transparent font-semibold text-white hover:bg-white/10 hover:text-white"
              >
                Shop Retail Drops
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/90 sm:text-sm">
              <a href={`tel:${COMPANY.phoneDial}`} className="inline-flex items-center gap-2 transition-opacity hover:opacity-80">
                <Phone aria-hidden="true" className="size-4 text-white" />
                {COMPANY.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${COMPANY.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
              >
                <MessageCircle aria-hidden="true" className="size-4 text-white" />
                WhatsApp us anytime
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
