import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'

const contactSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.email('Invalid email address'),
  phone: z.string().max(20).optional().or(z.literal('')),
  subject: z.string().max(120).optional().or(z.literal('')),
  message: z.string().min(10, 'Message is too short').max(3000),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      const first = parsed.error.issues[0]
      return NextResponse.json(
        { success: false, error: first?.message ?? 'Invalid message' },
        { status: 400 }
      )
    }

    const data = parsed.data

    await db.contactMessage.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        subject: data.subject || null,
        message: data.message,
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('POST /api/contact failed:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to send message. Please try again.' },
      { status: 500 }
    )
  }
}
