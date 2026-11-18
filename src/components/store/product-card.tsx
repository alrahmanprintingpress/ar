'use client'

import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Plus, Star } from 'lucide-react'
import { toast } from 'sonner'

import { Badge } from '@/components/ui/badge'
import { formatPKR } from '@/lib/format'
import { useAppStore } from '@/lib/store'
import type { Product } from '@/lib/types'

interface ProductCardProps {
  product: Product
  /** Optional grid index used to stagger the fade-up animation */
  index?: number
}

function discountPercent(product: Product): number | null {
  if (!product.compareAtPrice || product.compareAtPrice <= product.price) return null
  return Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const navigate = useAppStore((s) => s.navigate)
  const addToCart = useAppStore((s) => s.addToCart)
  const setCartOpen = useAppStore((s) => s.setCartOpen)

  const percent = discountPercent(product)
  const outOfStock = product.stock <= 0

  const open = () => navigate('product', product.id)

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      open()
    }
  }

  const handleQuickAdd = (e: ReactMouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    const size = product.sizes[Math.min(1, product.sizes.length - 1)] ?? 'M'
    const color = product.colors[0] ?? 'Default'
    addToCart(product, size, color, 1)
    toast.success(`${product.name} added to cart`)
    setCartOpen(true)
  }

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label={`View ${product.name}`}
      onClick={open}
      onKeyDown={handleKeyDown}
      className="group relative cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-card transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
    >
      <div className="relative aspect-square">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          <Badge className="border-0 bg-primary text-[10px] font-semibold tracking-wider text-primary-foreground">
            LIMITED RUN
          </Badge>
          {product.stock > 0 && product.stock < 20 && (
            <Badge className="border-0 bg-destructive text-[10px] font-semibold tracking-wider text-white">
              ONLY {product.stock} LEFT
            </Badge>
          )}
        </div>

        {percent !== null && (
          <Badge className="absolute right-3 top-3 border-0 bg-destructive text-[10px] font-semibold text-white">
            -{percent}%
          </Badge>
        )}

        <button
          type="button"
          onClick={handleQuickAdd}
          onKeyDown={(e: ReactKeyboardEvent<HTMLButtonElement>) => e.stopPropagation()}
          aria-label={`Add ${product.name} to cart`}
          disabled={outOfStock}
          className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition duration-200 hover:bg-primary/90 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground group-hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="size-4" />
        </button>
      </div>

      <div className="p-4">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{product.category}</p>
        <h3 className="mt-0.5 line-clamp-1 font-medium">{product.name}</h3>
        <div className="mt-1 flex items-center gap-1.5">
          <Star className="size-3.5 fill-primary text-primary" />
          <span className="text-xs font-medium">{product.rating}</span>
          <span className="text-xs text-muted-foreground">({product.reviews})</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-primary">{formatPKR(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPKR(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
