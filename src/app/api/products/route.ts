import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const rows = await db.product.findMany({
      orderBy: { createdAt: 'asc' },
    })

    const products = rows.map((r) => ({
      ...r,
      colors: JSON.parse(r.colors) as string[],
      sizes: JSON.parse(r.sizes) as string[],
    }))

    return NextResponse.json({ products })
  } catch (error) {
    console.error('GET /api/products failed:', error)
    return NextResponse.json(
      { error: 'Failed to load products' },
      { status: 500 }
    )
  }
}
