import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { estimateQuote } from '@/lib/pricing'

const quoteSchema = z.object({
  companyName: z.string().min(2, 'Company name is too short'),
  contactName: z.string().min(2, 'Contact name is too short'),
  email: z.email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is too short'),
  garmentType: z.string().min(1),
  printingMethod: z.string().min(1),
  quantity: z.number().int().min(50, 'Minimum order quantity is 50'),
  printColors: z.number().int().min(1).max(12).nullable().optional(),
  fabricQuality: z.string().min(1),
  placements: z.array(z.string()).default([]),
  notes: z.string().max(2000).optional(),
  designFile: z.string().max(500).optional(),
})

function generateReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)]
  }
  return `ARQ-${out}`
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = quoteSchema.safeParse(body)

    if (!parsed.success) {
      const first = parsed.error.issues[0]
      return NextResponse.json(
        { success: false, error: first?.message ?? 'Invalid quote request' },
        { status: 400 }
      )
    }

    const data = parsed.data

    // Compute the estimate server-side too (never trust client math)
    const estimate = estimateQuote({
      garmentType: data.garmentType,
      printingMethod: data.printingMethod,
      quantity: data.quantity,
      printColors: data.printColors ?? 1,
      fabricQuality: data.fabricQuality,
      placements: data.placements,
    })

    let reference = generateReference()
    // Guard against the (unlikely) unique-constraint collision
    for (let i = 0; i < 3; i++) {
      const exists = await db.quoteRequest.findUnique({ where: { reference } })
      if (!exists) break
      reference = generateReference()
    }

    const quote = await db.quoteRequest.create({
      data: {
        reference,
        companyName: data.companyName,
        contactName: data.contactName,
        email: data.email,
        phone: data.phone,
        garmentType: data.garmentType,
        printingMethod: data.printingMethod,
        quantity: data.quantity,
        printColors: data.printColors ?? null,
        fabricQuality: data.fabricQuality,
        placements: JSON.stringify(data.placements),
        notes: data.notes ?? null,
        designFile: data.designFile ?? null,
        estimateLow: estimate.isValid ? estimate.totalLow : null,
        estimateHigh: estimate.isValid ? estimate.totalHigh : null,
      },
    })

    return NextResponse.json({ success: true, reference: quote.reference })
  } catch (error) {
    console.error('POST /api/quotes failed:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to submit quote request. Please try again.' },
      { status: 500 }
    )
  }
}
