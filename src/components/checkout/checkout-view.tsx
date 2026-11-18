'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Banknote,
  Landmark,
  Loader2,
  Lock,
  ShoppingBag,
} from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { BANK_DETAILS, FREE_SHIPPING_THRESHOLD, SHIPPING_FLAT_RATE } from '@/lib/constants'
import { formatPKR } from '@/lib/format'
import { cartSubtotal, useAppStore } from '@/lib/store'
import type { OrderPayload, OrderResponse } from '@/lib/types'
import { cn } from '@/lib/utils'

const CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Other',
] as const

type PaymentMethod = OrderPayload['paymentMethod']

const BANK_ROWS: { label: string; value: string; mono?: boolean }[] = [
  { label: 'Bank', value: BANK_DETAILS.bank },
  { label: 'Account Title', value: BANK_DETAILS.accountTitle },
  { label: 'Account Number', value: BANK_DETAILS.accountNumber, mono: true },
  { label: 'IBAN', value: BANK_DETAILS.iban, mono: true },
]

export default function CheckoutView() {
  const items = useAppStore((s) => s.items)
  const clearCart = useAppStore((s) => s.clearCart)
  const navigate = useAppStore((s) => s.navigate)

  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [reference, setReference] = useState<string | null>(null)
  const [paidVia, setPaidVia] = useState<PaymentMethod>('COD')

  const subtotal = cartSubtotal(items)
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT_RATE
  const total = subtotal + shipping

  const submitOrder = async () => {
    const payload: OrderPayload = {
      customerName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      address: address.trim(),
      city,
      paymentMethod,
      items: items.map((i) => ({
        productId: i.productId,
        size: i.size,
        color: i.color,
        quantity: i.quantity,
      })),
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = (await res.json()) as OrderResponse
      if (data.success && data.reference) {
        setPaidVia(paymentMethod)
        setReference(data.reference)
        clearCart()
        window.scrollTo({ top: 0 })
      } else {
        toast.error(data.error ?? 'Something went wrong. Please try again.')
      }
    } catch {
      toast.error('Network error — could not reach the store. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'Please enter your full name (at least 3 characters).'
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(phone.trim())) {
      nextErrors.phone = 'Enter a valid phone number (e.g. 03001234567).'
    }
    if (address.trim().length < 10) {
      nextErrors.address = 'Please enter a complete street address (at least 10 characters).'
    }
    if (!city) {
      nextErrors.city = 'Please select your city.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      toast.error('Please fix the highlighted fields')
      return
    }
    void submitOrder()
  }

  // Success screen
  if (reference) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
      >
        <div className="mx-auto max-w-lg space-y-5 rounded-xl border border-white/10 bg-card p-8 text-center">
          <BadgeCheck className="mx-auto size-14 text-primary" />
          <h2 className="font-display text-3xl uppercase">Order Placed</h2>
          <p className="text-sm text-muted-foreground">We&apos;ll call you to confirm shortly.</p>
          <p className="rounded-lg bg-primary/10 px-4 py-2 font-mono text-lg tracking-widest text-primary">
            {reference}
          </p>

          {paidVia === 'BANK_TRANSFER' && (
            <div className="space-y-2 rounded-lg border border-white/10 bg-background p-4 text-left">
              <p className="text-sm font-semibold uppercase tracking-wide">Bank Transfer Details</p>
              {BANK_ROWS.map((row) => (
                <div key={row.label} className="flex justify-between gap-4 text-sm">
                  <span className="text-muted-foreground">{row.label}</span>
                  <span className={cn('text-right font-medium', row.mono && 'font-mono text-xs')}>
                    {row.value}
                  </span>
                </div>
              ))}
              <p className="pt-1 text-xs text-muted-foreground">
                Use your name as transfer reference.
              </p>
            </div>
          )}

          <Button variant="outline" onClick={() => navigate('store')} className="mt-2">
            Continue Shopping
          </Button>
        </div>
      </motion.div>
    )
  }

  // Empty cart screen
  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex w-full flex-col items-center justify-center gap-4 px-4 py-24 text-center"
      >
        <ShoppingBag className="size-12 text-muted-foreground/40" />
        <p className="font-display text-2xl uppercase">Your cart is empty</p>
        <p className="text-sm text-muted-foreground">Add a drop to your cart before checking out.</p>
        <Button onClick={() => navigate('store')}>Shop the store</Button>
      </motion.div>
    )
  }

  // Checkout form
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Checkout</p>
          <h1 className="font-display text-4xl uppercase">Almost There</h1>
          <p className="text-sm text-muted-foreground">
            Confirm your delivery details and place your order — pay cash or bank transfer.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="grid gap-8 lg:grid-cols-5">
          {/* Left: form */}
          <div className="space-y-6 lg:col-span-3">
            <section className="space-y-5 rounded-xl border border-white/10 bg-card p-6">
              <h2 className="font-display text-lg uppercase">Contact &amp; Delivery</h2>

              <div className="space-y-2">
                <Label htmlFor="checkout-name">Full Name *</Label>
                <Input
                  id="checkout-name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Muhammad Ahmed"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.fullName)}
                />
                {errors.fullName && (
                  <p className="text-xs text-destructive">{errors.fullName}</p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="checkout-phone">Phone (e.g. 03001234567) *</Label>
                  <Input
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03001234567"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkout-email">Email (optional)</Label>
                  <Input
                    id="checkout-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="checkout-address">Street address *</Label>
                <Textarea
                  id="checkout-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Street / Area landmark"
                  rows={3}
                  aria-invalid={Boolean(errors.address)}
                />
                {errors.address && <p className="text-xs text-destructive">{errors.address}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="checkout-city">City *</Label>
                <Select value={city} onValueChange={setCity}>
                  <SelectTrigger
                    id="checkout-city"
                    aria-label="City"
                    className={cn('w-full', errors.city && 'border-destructive')}
                  >
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    {CITIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.city && <p className="text-xs text-destructive">{errors.city}</p>}
              </div>
            </section>

            <section className="space-y-4 rounded-xl border border-white/10 bg-card p-6">
              <h2 className="font-display text-lg uppercase">Payment Method</h2>
              <RadioGroup
                value={paymentMethod}
                onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
                className="gap-3"
              >
                <div
                  onClick={() => setPaymentMethod('COD')}
                  className={cn(
                    'flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors',
                    paymentMethod === 'COD'
                      ? 'border-primary bg-primary/5'
                      : 'border-white/10 hover:border-white/25'
                  )}
                >
                  <RadioGroupItem value="COD" id="pay-cod" className="mt-0.5" />
                  <Banknote className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Cash on Delivery</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Pay in cash when your parcel arrives.
                    </p>
                  </div>
                </div>

                <div
                  onClick={() => setPaymentMethod('BANK_TRANSFER')}
                  className={cn(
                    'flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors',
                    paymentMethod === 'BANK_TRANSFER'
                      ? 'border-primary bg-primary/5'
                      : 'border-white/10 hover:border-white/25'
                  )}
                >
                  <RadioGroupItem value="BANK_TRANSFER" id="pay-bank" className="mt-0.5" />
                  <Landmark className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Bank Transfer</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Transfer to our Meezan Bank account, send receipt on WhatsApp.
                    </p>
                  </div>
                </div>
              </RadioGroup>
            </section>
          </div>

          {/* Right: summary */}
          <aside className="lg:col-span-2">
            <div className="space-y-4 rounded-xl border border-white/10 bg-card p-6 lg:sticky lg:top-24">
              <h2 className="font-display text-lg uppercase">Order Summary</h2>

              <div className="custom-scrollbar max-h-56 space-y-3 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.size}-${item.color}`} className="flex items-center gap-3">
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-md border border-white/10">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.color}/{item.size} &times; {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-primary">
                      {formatPKR(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <Separator className="bg-white/10" />

              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                {shipping === 0 ? (
                  <span className="font-medium text-primary">FREE</span>
                ) : (
                  <span>{formatPKR(shipping)}</span>
                )}
              </div>

              <Separator className="bg-white/10" />

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">{formatPKR(total)}</span>
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="glow-primary w-full font-semibold uppercase tracking-wide"
              >
                {submitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Placing Order…
                  </>
                ) : (
                  `Place Order — ${formatPKR(total)}`
                )}
              </Button>

              <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
                <Lock className="size-3.5" /> Secure checkout • COD available • 7-day exchange
              </p>
            </div>
          </aside>
        </form>
      </div>
    </motion.div>
  )
}
