'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Star } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatPKR } from '@/lib/format'
import { useAppStore } from '@/lib/store'
import type { Product } from '@/lib/types'

interface RetailPreviewProps {
  products: Product[]
}

export default function RetailPreview({ products }: RetailPreviewProps) {
  const navigate = useAppStore((s) => s.navigate)

  const featured = products.filter((p) => p.featured).slice(0, 4)

  return (
    <section id="retail" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            B2C Retail Store
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase sm:text-4xl">
            Fresh Drops — Limited Runs
          </h2>
          <p className="mt-4 text-muted-foreground">
            Our own designs, printed in-house. Every drop is capped at 50–100 pieces — once
            it&apos;s gone, it&apos;s gone.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {featured.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => navigate('product', product.id)}
              aria-label={`View ${product.name} in the retail store`}
              className="group relative cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-card text-left transition-transform hover:scale-[1.02]"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Badge className="absolute left-3 top-3 z-10 border-0 bg-primary text-[10px] text-primary-foreground">
                  LIMITED RUN
                </Badge>
                {product.compareAtPrice ? (
                  <Badge className="absolute right-3 top-3 z-10 border-0 bg-destructive text-[10px] text-white">
                    -{Math.round((1 - product.price / product.compareAtPrice) * 100)}%
                  </Badge>
                ) : null}
              </div>
              <div className="p-4">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {product.category}
                </p>
                <h3 className="mt-1 font-medium line-clamp-1">{product.name}</h3>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-primary">{formatPKR(product.price)}</span>
                    {product.compareAtPrice ? (
                      <span className="text-sm text-muted-foreground line-through">
                        {formatPKR(product.compareAtPrice)}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star aria-hidden="true" className="size-3.5 fill-primary text-primary" />
                    <span>{product.rating}</span>
                    <span>({product.reviews})</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mt-10 flex justify-center"
        >
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate('store')}
            className="font-semibold uppercase tracking-wide"
          >
            Browse the full store
            <ArrowRight aria-hidden="true" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
