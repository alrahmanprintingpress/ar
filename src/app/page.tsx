import { db } from '@/lib/db'
import AppShell from '@/components/app-shell'
import { IMAGE_VERSION } from '@/lib/constants'
import type { Product } from '@/lib/types'

// Products change with stock levels and new drops — always render fresh
export const dynamic = 'force-dynamic'

export default async function Page() {
  const rows = await db.product.findMany({
    orderBy: { createdAt: 'asc' },
  })

  const products: Product[] = rows.map((r) => ({
    id: r.id,
    name: r.name,
    slug: r.slug,
    description: r.description,
    price: r.price,
    compareAtPrice: r.compareAtPrice,
    category: r.category,
    imageUrl: `${r.imageUrl}${IMAGE_VERSION}`,
    colors: JSON.parse(r.colors) as string[],
    sizes: JSON.parse(r.sizes) as string[],
    stock: r.stock,
    featured: r.featured,
    rating: r.rating,
    reviews: r.reviews,
  }))

  return <AppShell products={products} />
}
