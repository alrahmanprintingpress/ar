'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  BadgeCheck,
  ChevronRight,
  Minus,
  PackageX,
  Plus,
  Printer,
  RefreshCcw,
  ShoppingBag,
  Star,
  Truck,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { toast } from 'sonner'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatPKR } from '@/lib/format'
import { useAppStore } from '@/lib/store'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

const COLOR_HEX: Record<string, string> = {
  'Jet Black': '#171717',
  'Off White': '#f5f0e8',
  Charcoal: '#36454f',
  'Storm Grey': '#53585f',
  Forest: '#228B22',
  Olive: '#6b7233',
  'Deep Green': '#1b4d3e',
  Maroon: '#5c1a2e',
  'Black/Orange': '#171717',
  'Faded Charcoal': '#4a4d52',
  Sand: '#d6c9a8',
  Inferno: '#f97316',
  Ember: '#e25822',
  'Ember Orange': '#f97316',
  Natural: '#e8dcc4',
}

const FALLBACK_HEX = '#3f3f46'

const CARE_LINES = [
  'Premium combed cotton / fleece build',
  'Machine wash cold, inside-out',
  'Do not iron directly on print',
  'Print guaranteed 50+ washes',
]

const TRUST_ITEMS: { icon: LucideIcon; label: string }[] = [
  { icon: BadgeCheck, label: 'Quality checked' },
  { icon: Truck, label: 'COD available' },
  { icon: RefreshCcw, label: '7-day exchange' },
]

interface ProductDetailProps {
  products: Product[]
}

export default function ProductDetail({ products }: ProductDetailProps) {
  const activeProductId = useAppStore((s) => s.activeProductId)
  const navigate = useAppStore((s) => s.navigate)
  const addToCart = useAppStore((s) => s.addToCart)
  const setCartOpen = useAppStore((s) => s.setCartOpen)

  const product = products.find((p) => p.id === activeProductId)

  // Selection state — reset whenever the active product changes (detail -> detail)
  const [prevProductId, setPrevProductId] = useState<string | null>(product?.id ?? null)
  const [color, setColor] = useState(product?.colors[0] ?? 'Default')
  const [size, setSize] = useState(product?.sizes[1] ?? product?.sizes[0] ?? 'M')
  const [qty, setQty] = useState(1)

  if ((product?.id ?? null) !== prevProductId) {
    setPrevProductId(product?.id ?? null)
    setColor(product?.colors[0] ?? 'Default')
    setSize(product?.sizes[1] ?? product?.sizes[0] ?? 'M')
    setQty(1)
  }

  if (!product) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center justify-center gap-4 px-4 py-24 text-center"
      >
        <PackageX className="size-12 text-muted-foreground/40" />
        <p className="font-display text-2xl uppercase">Product not found</p>
        <p className="text-sm text-muted-foreground">This drop may have sold out or moved.</p>
        <Button variant="outline" onClick={() => navigate('store')}>
          Back to store
        </Button>
      </motion.div>
    )
  }

  const percent =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : null

  const outOfStock = product.stock <= 0
  const maxQty = Math.min(99, product.stock)

  const handleQty = (delta: number) => {
    if (outOfStock) return
    setQty((q) => Math.min(Math.max(1, q + delta), Math.max(1, maxQty)))
  }

  const handleAddToCart = () => {
    if (outOfStock) return
    addToCart(product, size, color, qty)
    toast.success(`${product.name} added to cart`)
    setCartOpen(true)
  }

  const handleBuyNow = () => {
    if (outOfStock) return
    addToCart(product, size, color, qty)
    navigate('checkout')
  }

  const related = [
    ...products.filter((p) => p.category === product.category && p.id !== product.id),
    ...products.filter((p) => p.category !== product.category && p.id !== product.id),
  ].slice(0, 4)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('store')}
          className="-ml-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back
        </Button>

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <button
            type="button"
            onClick={() => navigate('store')}
            className="text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Store
          </button>
          <ChevronRight className="size-3.5" />
          <span>{product.category}</span>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: image */}
          <div className="space-y-3">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-card"
            >
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {percent !== null && (
                <Badge className="absolute left-4 top-4 border-0 bg-destructive text-xs font-semibold text-white">
                  -{percent}%
                </Badge>
              )}
            </motion.div>
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Printer className="size-3.5" /> Printed in-house
              </span>
              <span className="flex items-center gap-1.5">
                <Truck className="size-3.5" /> Ships in 2&ndash;4 working days
              </span>
            </div>
          </div>

          {/* Right: details */}
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {product.category}
              </p>
              <h1 className="font-display text-3xl uppercase lg:text-4xl">{product.name}</h1>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'size-4',
                        i < Math.round(product.rating)
                          ? 'fill-primary text-primary'
                          : 'text-muted-foreground/50'
                      )}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-bold text-primary">{formatPKR(product.price)}</span>
                {product.compareAtPrice && (
                  <span className="text-lg text-muted-foreground line-through">
                    {formatPKR(product.compareAtPrice)}
                  </span>
                )}
                {product.compareAtPrice && (
                  <Badge className="border-transparent bg-primary/15 text-primary">
                    SAVE {formatPKR(product.compareAtPrice - product.price)}
                  </Badge>
                )}
              </div>
              <p className="leading-relaxed text-muted-foreground">{product.description}</p>
            </div>

            {/* Color */}
            <div className="space-y-2">
              <p className="text-sm font-medium">
                Color: <span className="text-muted-foreground">{color}</span>
              </p>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Select color ${c}`}
                    aria-pressed={c === color}
                    onClick={() => setColor(c)}
                    style={{ backgroundColor: COLOR_HEX[c] ?? FALLBACK_HEX }}
                    className={cn(
                      'size-9 rounded-full border-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                      c === color
                        ? 'border-primary ring-2 ring-inset ring-background'
                        : 'border-white/20 hover:border-white/50'
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="space-y-2">
              <p className="text-sm font-medium">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={s === size}
                    onClick={() => setSize(s)}
                    className={cn(
                      'rounded-md border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                      s === size
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-white/15 text-foreground hover:border-primary/50'
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-2">
              <p className="text-sm font-medium">Quantity</p>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="size-9"
                  aria-label="Decrease quantity"
                  onClick={() => handleQty(-1)}
                  disabled={outOfStock || qty <= 1}
                >
                  <Minus className="size-4" />
                </Button>
                <span className="w-10 text-center font-bold" aria-live="polite">
                  {qty}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-9"
                  aria-label="Increase quantity"
                  onClick={() => handleQty(1)}
                  disabled={outOfStock || qty >= maxQty}
                >
                  <Plus className="size-4" />
                </Button>
                {outOfStock ? (
                  <span className="text-xs font-medium text-destructive">Out of stock</span>
                ) : (
                  <span className="text-xs text-muted-foreground">In stock: {product.stock} pcs</span>
                )}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="flex-1 font-semibold uppercase tracking-wide"
                onClick={handleAddToCart}
                disabled={outOfStock}
              >
                <ShoppingBag className="size-4" /> Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="flex-1 font-semibold uppercase tracking-wide"
                onClick={handleBuyNow}
                disabled={outOfStock}
              >
                <Zap className="size-4" /> Buy It Now
              </Button>
            </div>

            {/* Trust row */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-4">
              {TRUST_ITEMS.map(({ icon: Icon, label }) => (
                <span key={label} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Icon className="size-4 text-primary" /> {label}
                </span>
              ))}
            </div>

            {/* Fabric & Care */}
            <Accordion type="single" collapsible className="rounded-xl border border-white/10 bg-card px-4">
              <AccordionItem value="fabric-care" className="border-white/10">
                <AccordionTrigger className="text-sm font-medium hover:no-underline">
                  Fabric &amp; Care
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc space-y-2 pl-4 text-sm text-muted-foreground">
                    {CARE_LINES.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-10 space-y-4">
            <h2 className="font-display text-xl uppercase">You May Also Like</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {related.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    navigate('product', p.id)
                    window.scrollTo({ top: 0 })
                  }}
                  className="group text-left focus-visible:outline-none"
                >
                  <div className="relative aspect-square overflow-hidden rounded-lg border border-white/10 bg-card">
                    <Image
                      src={p.imageUrl}
                      alt={p.name}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 line-clamp-1 text-sm font-medium">{p.name}</p>
                  <p className="text-sm font-bold text-primary">{formatPKR(p.price)}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}
