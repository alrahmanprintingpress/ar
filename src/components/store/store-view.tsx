'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, SearchX } from 'lucide-react'

import ProductCard from '@/components/store/product-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CATEGORIES } from '@/lib/constants'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating'

interface StoreViewProps {
  products: Product[]
}

export default function StoreView({ products }: StoreViewProps) {
  const [category, setCategory] = useState<string>('All')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortKey>('featured')

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    const byCategory =
      category === 'All' ? products : products.filter((p) => p.category === category)
    const bySearch = query
      ? byCategory.filter((p) => p.name.toLowerCase().includes(query))
      : byCategory

    const sorted = [...bySearch]
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured))
        break
    }
    return sorted
  }, [products, category, search, sort])

  const resetFilters = () => {
    setCategory('All')
    setSearch('')
    setSort('featured')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full space-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      {/* Header */}
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          B2C Retail Store
        </p>
        <h1 className="font-display text-4xl uppercase">Exclusive Drops</h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Our own designs, printed in-house and capped at 50&ndash;100 pieces per run. When a drop
          sells out, it&apos;s gone for good.
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                category === cat
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-white/10 text-muted-foreground hover:border-primary/50 hover:text-foreground'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products…"
              aria-label="Search products"
              className="pl-9"
            />
          </div>
          <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
            <SelectTrigger aria-label="Sort products" className="w-full sm:w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="rating">Top Rated</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Result count */}
      <p className="-mt-4 text-sm text-muted-foreground">{filtered.length} products</p>

      {/* Grid / Empty state */}
      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/10 py-16 text-center"
        >
          <SearchX className="size-12 text-muted-foreground/40" />
          <p className="font-display text-xl uppercase">No products match</p>
          <p className="text-sm text-muted-foreground">Try a different search term or category.</p>
          <Button variant="outline" onClick={resetFilters} className="mt-2">
            Reset filters
          </Button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}
    </motion.div>
  )
}
