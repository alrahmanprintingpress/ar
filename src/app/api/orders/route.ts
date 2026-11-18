import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FLAT_RATE } from '@/lib/constants'

const orderSchema = z.object({
  customerName: z.string().min(3, 'Name is too short'),
  phone: z.string().min(10, 'Phone number is too short'),
  email: z.string().max(200).optional().or(z.literal('')),
  address: z.string().min(10, 'Address is too short'),
  city: z.string().min(2, 'City is required'),
  paymentMethod: z.enum(['COD', 'BANK_TRANSFER']),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        size: z.string().min(1),
        color: z.string().min(1),
        quantity: z.number().int().min(1).max(99),
      })
    )
    .min(1, 'Cart is empty'),
})

function generateReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)]
  }
  return `ARO-${out}`
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = orderSchema.safeParse(body)

    if (!parsed.success) {
      const first = parsed.error.issues[0]
      return NextResponse.json(
        { success: false, error: first?.message ?? 'Invalid order' },
        { status: 400 }
      )
    }

    const data = parsed.data

    // Load authoritative prices from the database (never trust client prices)
    const dbProducts = await db.product.findMany({
      where: { id: { in: data.items.map((i) => i.productId) } },
    })
    const productMap = new Map(dbProducts.map((p) => [p.id, p]))

    let subtotal = 0
    const items = data.items.map((item) => {
      const product = productMap.get(item.productId)
      if (!product) {
        throw new Error('One of the products no longer exists')
      }
      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for "${product.name}"`)
      }
      subtotal += product.price * item.quantity
      return {
        productId: product.id,
        name: product.name,
        imageUrl: product.imageUrl,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
        price: product.price,
      }
    })

    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT_RATE
    const total = subtotal + shipping

    let reference = generateReference()
    for (let i = 0; i < 3; i++) {
      const exists = await db.order.findUnique({ where: { reference } })
      if (!exists) break
      reference = generateReference()
    }

    const order = await db.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          reference,
          customerName: data.customerName,
          phone: data.phone,
          email: data.email || null,
          address: data.address,
          city: data.city,
          paymentMethod: data.paymentMethod,
          subtotal,
          shipping,
          total,
          items: {
            create: items,
          },
        },
        include: { items: true },
      })

      // Decrement stock atomically
      for (const item of items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        })
      }

      return created
    })

    return NextResponse.json({
      success: true,
      reference: order.reference,
      total: order.total,
    })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to place order. Please try again.'
    console.error('POST /api/orders failed:', message)
    return NextResponse.json({ success: false, error: message }, { status: 400 })
  }
}
