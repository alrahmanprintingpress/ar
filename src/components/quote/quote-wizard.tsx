'use client'

import { useMemo, useRef, useState } from 'react'
import type { ChangeEvent, ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  Check,
  Droplets,
  FileCheck2,
  HardHat,
  Layers,
  Loader2,
  Package,
  Send,
  Shirt,
  Sparkles,
  UploadCloud,
  Wand2,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { toast } from 'sonner'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useAppStore } from '@/lib/store'
import {
  estimateQuote,
  FABRIC_QUALITIES,
  GARMENT_TYPES,
  MOQ,
  PLACEMENT_OPTIONS,
  PRINT_METHODS,
  QUANTITY_PRESETS,
} from '@/lib/pricing'
import { formatPKR } from '@/lib/format'
import { cn } from '@/lib/utils'

// ---------------------------------------------------------------------------
// Local types
// ---------------------------------------------------------------------------

interface QuoteForm {
  companyName: string
  contactName: string
  email: string
  phone: string
  garmentType: string
  fabricQuality: string
  printingMethod: string
  quantity: string
  printColors: number
  placements: string[]
  notes: string
  designFile: string | null
  designFileName: string | null
}

type FieldName =
  | 'companyName'
  | 'contactName'
  | 'email'
  | 'phone'
  | 'garmentType'
  | 'fabricQuality'
  | 'printingMethod'
  | 'quantity'

interface QuoteSubmitResponse {
  success: boolean
  reference?: string
  error?: string
}

interface UploadResponse {
  success: boolean
  url?: string
  error?: string
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const STEPS = ['Your Business', 'Garment & Fabric', 'Print & Quantity', 'Design & Review'] as const

const GARMENT_ICONS: Record<string, LucideIcon> = {
  'T-Shirt': Shirt,
  'Polo': BadgeCheck,
  'Hoodie': Package,
  'Cap': HardHat,
  'Custom / Other': Wand2,
}

const METHOD_ICONS: Record<string, LucideIcon> = {
  'Screen Printing': Layers,
  'Sublimation': Droplets,
  'Digital Heat Transfer (DTF)': Sparkles,
  'Embroidery': Award,
}

const METHOD_DESCRIPTIONS: Record<string, string> = {
  'Screen Printing': 'Best for bold, high-volume runs (500+ pcs)',
  'Sublimation': 'All-over full-color prints, ideal for sportswear',
  'Digital Heat Transfer (DTF)': 'Photo-quality full-color, no color limits',
  'Embroidery': 'Premium stitched finish for corporate wear',
}

const FABRIC_DESCRIPTIONS: Record<string, string> = {
  Economy: 'Budget-friendly, great for events',
  Standard: 'Our recommended daily driver',
  Premium: 'Heavyweight, retail-grade finish',
}

const FULL_COLOR_METHODS = new Set(['Sublimation', 'Digital Heat Transfer (DTF)'])

const PRINT_COLOR_OPTIONS = [1, 2, 3, 4, 5, 6]

const EMAIL_REGEX = /^\S+@\S+\.\S+$/
const PHONE_REGEX = /^[0-9+\-\s]{10,15}$/

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024

const INITIAL_FORM: QuoteForm = {
  companyName: '',
  contactName: '',
  email: '',
  phone: '',
  garmentType: '',
  fabricQuality: '',
  printingMethod: '',
  quantity: '',
  printColors: 1,
  placements: [],
  notes: '',
  designFile: null,
  designFileName: null,
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

function validateBusiness(form: QuoteForm): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {}
  if (!form.companyName.trim()) errors.companyName = 'Company or brand name is required'
  if (!form.contactName.trim()) errors.contactName = 'Your name is required'
  if (!EMAIL_REGEX.test(form.email.trim())) errors.email = 'Enter a valid email address'
  if (!PHONE_REGEX.test(form.phone.trim()))
    errors.phone = 'Enter a valid phone number (10–15 digits)'
  return errors
}

function validateGarment(form: QuoteForm): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {}
  if (!form.garmentType) errors.garmentType = 'Select a garment type'
  if (!form.fabricQuality) errors.fabricQuality = 'Select a fabric quality'
  return errors
}

function validatePrint(form: QuoteForm): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {}
  if (!form.printingMethod) errors.printingMethod = 'Select a printing method'
  if ((parseInt(form.quantity) || 0) < MOQ)
    errors.quantity = `Minimum order quantity is ${MOQ} pieces`
  return errors
}

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

interface FieldProps {
  id: string
  label: string
  error?: string
  required?: boolean
  children: ReactNode
}

function Field({ id, label, error, required, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label}
        {required ? <span className="text-primary"> *</span> : null}
      </Label>
      {children}
      {error ? <p className="text-destructive text-xs mt-1">{error}</p> : null}
    </div>
  )
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="text-xs uppercase tracking-wide text-muted-foreground shrink-0">
        {label}
      </span>
      <span className="text-sm font-medium text-right min-w-0">{value}</span>
    </div>
  )
}

// ---------------------------------------------------------------------------
// QuoteWizard
// ---------------------------------------------------------------------------

export default function QuoteWizard() {
  const navigate = useAppStore((s) => s.navigate)

  const [step, setStep] = useState(1)
  const [form, setForm] = useState<QuoteForm>(INITIAL_FORM)
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [attempted, setAttempted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [reference, setReference] = useState<string | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const topRef = useRef<HTMLDivElement>(null)

  const fullColor = FULL_COLOR_METHODS.has(form.printingMethod)

  const estimate = useMemo(
    () =>
      estimateQuote({
        garmentType: form.garmentType,
        printingMethod: form.printingMethod,
        quantity: parseInt(form.quantity) || 0,
        printColors: form.printColors,
        fabricQuality: form.fabricQuality,
        placements: form.placements,
      }),
    [
      form.garmentType,
      form.printingMethod,
      form.quantity,
      form.printColors,
      form.fabricQuality,
      form.placements,
    ]
  )

  const errors = useMemo(
    () => ({ ...validateBusiness(form), ...validateGarment(form), ...validatePrint(form) }),
    [form]
  )

  const errorFor = (field: FieldName): string | undefined =>
    attempted || touched[field] ? errors[field] : undefined

  const setField = <K extends keyof QuoteForm>(key: K, value: QuoteForm[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const markTouched = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const goToStep = (next: number) => {
    setStep(next)
    setAttempted(false)
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleContinue = () => {
    setAttempted(true)
    const stepErrors =
      step === 1 ? validateBusiness(form) : step === 2 ? validateGarment(form) : validatePrint(form)
    if (Object.keys(stepErrors).length > 0) return
    goToStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) goToStep(step - 1)
  }

  const togglePlacement = (option: string) => {
    setForm((prev) => ({
      ...prev,
      placements: prev.placements.includes(option)
        ? prev.placements.filter((p) => p !== option)
        : [...prev.placements, option],
    }))
  }

  const handleDesignFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (file.size > MAX_UPLOAD_BYTES) {
      toast.error('File is too large — maximum upload size is 10MB.')
      return
    }
    setUploading(true)
    try {
      const body = new FormData()
      body.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body })
      const data: UploadResponse = await res.json()
      if (res.ok && data.success && data.url) {
        setField('designFile', data.url)
        setField('designFileName', file.name)
        toast.success('Design file attached.')
      } else {
        toast.error(data.error ?? 'Upload failed — please try a different file.')
      }
    } catch {
      toast.error('Upload failed — please check your connection and try again.')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName: form.companyName.trim(),
          contactName: form.contactName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          garmentType: form.garmentType,
          printingMethod: form.printingMethod,
          quantity: parseInt(form.quantity) || 0,
          printColors: form.printColors,
          fabricQuality: form.fabricQuality,
          placements: form.placements,
          notes: form.notes.trim() || undefined,
          designFile: form.designFile ?? undefined,
        }),
      })
      const data: QuoteSubmitResponse = await res.json()
      if (res.ok && data.success && data.reference) {
        setReference(data.reference)
        toast.success(`Quote request submitted — reference ${data.reference}`)
      } else {
        toast.error(data.error ?? 'Failed to submit quote request. Please try again.')
      }
    } catch {
      toast.error('Network error — please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // -------------------------------------------------------------------------
  // Success (submitted) state
  // -------------------------------------------------------------------------

  if (reference) {
    return (
      <section className="bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-xl"
          >
            <Card className="border-border rounded-xl p-8 gap-6 items-center text-center">
              <BadgeCheck className="size-16 text-primary mx-auto" aria-hidden="true" />
              <h2 className="text-3xl font-bold tracking-tight">Quote Request Received</h2>
              <p className="text-muted-foreground">
                Our bulk order team will contact you within 24 hours with a formal quotation.
              </p>
              <div>
                <p className="font-mono text-xl bg-primary/10 text-primary px-6 py-3 rounded-lg tracking-widest inline-block">
                  {reference}
                </p>
                <p className="text-xs text-muted-foreground mt-3">
                  Keep this reference for tracking.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row justify-center gap-3 w-full">
                <Button variant="outline" onClick={() => navigate('home')}>
                  Back to Home
                </Button>
                <Button onClick={() => navigate('store')}>Shop Retail Drops</Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    )
  }

  // -------------------------------------------------------------------------
  // Wizard
  // -------------------------------------------------------------------------

  return (
    <section className="bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <header className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
            B2B Bulk Orders
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">Request a Quote</h1>
          <p className="text-muted-foreground mt-3">
            Tell us what you need — get a live estimate instantly and a formal quote within 24
            hours.
          </p>
        </header>

        <div ref={topRef}>
          <Card className="border-border rounded-xl p-6 gap-5">
            {/* Progress header */}
            <div>
              <div className="hidden sm:flex items-center justify-between">
                {STEPS.map((label, index) => {
                  const number = index + 1
                  const done = number < step
                  const current = number === step
                  return (
                    <div key={label} className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          'flex size-7 items-center justify-center rounded-full border text-xs font-semibold',
                          done && 'border-primary/30 bg-primary/10 text-primary',
                          current && 'border-primary bg-primary text-primary-foreground',
                          !done && !current && 'border-border bg-muted text-muted-foreground'
                        )}
                        aria-current={current ? 'step' : undefined}
                      >
                        {done ? <Check className="size-3.5" aria-hidden="true" /> : number}
                      </span>
                      <span
                        className={cn(
                          'text-sm',
                          current && 'font-semibold text-primary',
                          done && 'text-foreground',
                          !done && !current && 'text-muted-foreground'
                        )}
                      >
                        {label}
                      </span>
                    </div>
                  )
                })}
              </div>
              <p className="text-xs text-muted-foreground sm:hidden">
                Step {step}/{STEPS.length}
              </p>
              <Progress
                value={(step / STEPS.length) * 100}
                className="h-2 mt-3"
                aria-label="Quote wizard progress"
              />
            </div>

            {/* Step content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35 }}
              >
                {/* STEP 1 — Your Business */}
                {step === 1 && (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      id="quote-company"
                      label="Company / Brand Name"
                      required
                      error={errorFor('companyName')}
                    >
                      <Input
                        id="quote-company"
                        value={form.companyName}
                        onChange={(e) => setField('companyName', e.target.value)}
                        onBlur={() => markTouched('companyName')}
                        placeholder="e.g. Skyline Sportswear"
                        aria-invalid={Boolean(errorFor('companyName'))}
                      />
                    </Field>
                    <Field
                      id="quote-name"
                      label="Your Name"
                      required
                      error={errorFor('contactName')}
                    >
                      <Input
                        id="quote-name"
                        value={form.contactName}
                        onChange={(e) => setField('contactName', e.target.value)}
                        onBlur={() => markTouched('contactName')}
                        placeholder="e.g. Ahmed Raza"
                        aria-invalid={Boolean(errorFor('contactName'))}
                      />
                    </Field>
                    <Field id="quote-email" label="Email" required error={errorFor('email')}>
                      <Input
                        id="quote-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setField('email', e.target.value)}
                        onBlur={() => markTouched('email')}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errorFor('email'))}
                      />
                    </Field>
                    <Field id="quote-phone" label="Phone" required error={errorFor('phone')}>
                      <Input
                        id="quote-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setField('phone', e.target.value)}
                        onBlur={() => markTouched('phone')}
                        placeholder="+92 3XX XXXXXXX"
                        aria-invalid={Boolean(errorFor('phone'))}
                      />
                    </Field>
                  </div>
                )}

                {/* STEP 2 — Garment & Fabric */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label>Garment type</Label>
                      <div
                        role="radiogroup"
                        aria-label="Garment type"
                        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
                      >
                        {GARMENT_TYPES.map((type) => {
                          const Icon = GARMENT_ICONS[type] ?? Package
                          const selected = form.garmentType === type
                          return (
                            <button
                              key={type}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => setField('garmentType', type)}
                              className={cn(
                                'rounded-lg border p-4 text-center cursor-pointer transition-colors hover:border-primary/50',
                                selected ? 'border-primary bg-primary/5' : 'border-border bg-card'
                              )}
                            >
                              <Icon className="text-primary mx-auto size-6" aria-hidden="true" />
                              <span className="text-sm font-medium mt-2 block">{type}</span>
                            </button>
                          )
                        })}
                      </div>
                      {errorFor('garmentType') ? (
                        <p className="text-destructive text-xs mt-1">{errorFor('garmentType')}</p>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <Label>Fabric quality</Label>
                      <div
                        role="radiogroup"
                        aria-label="Fabric quality"
                        className="grid gap-3 sm:grid-cols-3"
                      >
                        {FABRIC_QUALITIES.map((quality) => {
                          const selected = form.fabricQuality === quality
                          return (
                            <button
                              key={quality}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => setField('fabricQuality', quality)}
                              className={cn(
                                'rounded-lg border p-4 text-left cursor-pointer transition-colors hover:border-primary/50',
                                selected ? 'border-primary bg-primary/5' : 'border-border bg-card'
                              )}
                            >
                              <span className="text-sm font-semibold block">{quality}</span>
                              <span className="text-xs text-muted-foreground mt-1 block">
                                {FABRIC_DESCRIPTIONS[quality] ?? ''}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                      {errorFor('fabricQuality') ? (
                        <p className="text-destructive text-xs mt-1">{errorFor('fabricQuality')}</p>
                      ) : null}
                    </div>
                  </div>
                )}

                {/* STEP 3 — Print & Quantity */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label>Printing method</Label>
                      <div
                        role="radiogroup"
                        aria-label="Printing method"
                        className="space-y-3"
                      >
                        {PRINT_METHODS.map((method) => {
                          const Icon = METHOD_ICONS[method] ?? Layers
                          const selected = form.printingMethod === method
                          return (
                            <button
                              key={method}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => setField('printingMethod', method)}
                              className={cn(
                                'flex w-full items-start gap-3 rounded-lg border p-4 text-left cursor-pointer transition-colors hover:border-primary/50',
                                selected ? 'border-primary bg-primary/5' : 'border-border bg-card'
                              )}
                            >
                              <Icon
                                className={cn(
                                  'mt-0.5 size-5 shrink-0',
                                  selected ? 'text-primary' : 'text-muted-foreground'
                                )}
                                aria-hidden="true"
                              />
                              <span className="min-w-0">
                                <span className="text-sm font-medium block">{method}</span>
                                <span className="text-xs text-muted-foreground mt-0.5 block">
                                  {METHOD_DESCRIPTIONS[method] ?? ''}
                                </span>
                              </span>
                            </button>
                          )
                        })}
                      </div>
                      {errorFor('printingMethod') ? (
                        <p className="text-destructive text-xs mt-1">
                          {errorFor('printingMethod')}
                        </p>
                      ) : null}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field
                        id="quote-quantity"
                        label={`Quantity (min ${MOQ})`}
                        required
                        error={errorFor('quantity')}
                      >
                        <Input
                          id="quote-quantity"
                          type="number"
                          min={MOQ}
                          step="1"
                          inputMode="numeric"
                          placeholder="e.g. 500"
                          value={form.quantity}
                          onChange={(e) => setField('quantity', e.target.value)}
                          onBlur={() => markTouched('quantity')}
                          aria-invalid={Boolean(errorFor('quantity'))}
                        />
                        <div className="flex flex-wrap gap-2">
                          {QUANTITY_PRESETS.map((preset) => {
                            const selected = form.quantity === String(preset)
                            return (
                              <button
                                key={preset}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => {
                                  setField('quantity', String(preset))
                                  markTouched('quantity')
                                }}
                                className={cn(
                                  'rounded-full border px-3 py-1.5 text-xs transition-colors',
                                  selected
                                    ? 'bg-primary text-primary-foreground border-primary'
                                    : 'border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'
                                )}
                              >
                                {preset.toLocaleString('en-PK')}
                              </button>
                            )
                          })}
                        </div>
                      </Field>

                      <Field id="quote-colors" label="Number of print colors">
                        <Select
                          value={String(form.printColors)}
                          onValueChange={(value) => setField('printColors', Number(value))}
                          disabled={fullColor}
                        >
                          <SelectTrigger id="quote-colors" className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {PRINT_COLOR_OPTIONS.map((count) => (
                              <SelectItem key={count} value={String(count)}>
                                {count} {count === 1 ? 'color' : 'colors'}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {fullColor ? (
                          <p className="text-xs text-muted-foreground">
                            Full-color methods don&apos;t need color counts — estimate ignores
                            this.
                          </p>
                        ) : null}
                      </Field>
                    </div>

                    <div className="space-y-2">
                      <Label>Print placements (optional)</Label>
                      <div className="flex flex-wrap gap-2">
                        {PLACEMENT_OPTIONS.map((option) => {
                          const selected = form.placements.includes(option)
                          return (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => togglePlacement(option)}
                              className={cn(
                                'rounded-full border px-4 py-2 text-xs font-medium transition-colors',
                                selected
                                  ? 'bg-primary text-primary-foreground border-primary'
                                  : 'border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'
                              )}
                            >
                              {option}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {estimate.isValid ? (
                      <div className="rounded-xl border border-border bg-muted/60 p-4 flex flex-wrap justify-between gap-2 items-center">
                        <p className="text-sm">
                          Estimated{' '}
                          <span className="font-bold text-primary">
                            {formatPKR(estimate.perPiece)}/pc
                          </span>
                        </p>
                        <p className="text-sm">
                          Total:{' '}
                          <span className="font-semibold">
                            {formatPKR(estimate.totalLow)} – {formatPKR(estimate.totalHigh)}
                          </span>
                        </p>
                        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                          <Badge variant="secondary">
                            {estimate.discountPercent}% volume discount
                          </Badge>
                          <Badge variant="secondary">{estimate.tierDays} production</Badge>
                        </div>
                      </div>
                    ) : null}
                  </div>
                )}

                {/* STEP 4 — Design & Review */}
                {step === 4 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="quote-design">Design file (optional)</Label>
                      <input
                        ref={fileInputRef}
                        id="quote-design"
                        type="file"
                        accept=".png,.jpg,.jpeg,.webp,.pdf,.ai,.psd,.svg,.zip"
                        className="sr-only"
                        aria-label="Design file upload"
                        onChange={handleDesignFile}
                        disabled={uploading}
                      />
                      <label
                        htmlFor="quote-design"
                        aria-disabled={uploading}
                        className={cn(
                          'block rounded-xl border-2 border-dashed p-8 text-center cursor-pointer transition-colors',
                          uploading
                            ? 'border-primary/30 opacity-70 cursor-wait'
                            : 'border-border bg-card hover:border-primary/50'
                        )}
                      >
                        <UploadCloud
                          className="mx-auto text-muted-foreground size-8"
                          aria-hidden="true"
                        />
                        <span className="mt-2 block text-sm font-medium">
                          {uploading ? 'Uploading…' : 'Upload your design file'}
                        </span>
                        <span className="mt-1 block text-xs text-muted-foreground">
                          PNG, JPG, PDF, AI, PSD — up to 10MB
                        </span>
                      </label>
                      {uploading ? (
                        <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/60 px-4 py-3">
                          <Loader2
                            className="size-4 animate-spin text-primary shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-sm text-muted-foreground">Uploading design…</span>
                        </div>
                      ) : form.designFileName ? (
                        <div className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3">
                          <FileCheck2
                            className="size-4 text-primary shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-sm font-medium truncate min-w-0 flex-1">
                            {form.designFileName}
                          </span>
                          <Badge>Attached</Badge>
                        </div>
                      ) : null}
                    </div>

                    <Field id="quote-notes" label="Notes (optional)">
                      <Textarea
                        id="quote-notes"
                        rows={5}
                        placeholder="Fabric preferences, deadlines, delivery city, etc."
                        value={form.notes}
                        onChange={(e) => setField('notes', e.target.value)}
                      />
                    </Field>

                    <div className="rounded-xl border border-border bg-muted/60 p-6 grid gap-4 sm:grid-cols-2">
                      <div className="space-y-3">
                        <ReviewRow label="Garment" value={form.garmentType || '—'} />
                        <ReviewRow label="Method" value={form.printingMethod || '—'} />
                        <ReviewRow
                          label="Quantity"
                          value={
                            form.quantity
                              ? `${(parseInt(form.quantity) || 0).toLocaleString('en-PK')} pcs`
                              : '—'
                          }
                        />
                        <ReviewRow label="Fabric" value={form.fabricQuality || '—'} />
                        <ReviewRow
                          label="Placements"
                          value={form.placements.length ? form.placements.join(', ') : '—'}
                        />
                        <ReviewRow
                          label="Colors"
                          value={
                            fullColor
                              ? 'Full color'
                              : `${form.printColors} ${form.printColors === 1 ? 'color' : 'colors'}`
                          }
                        />
                      </div>
                      <div className="space-y-3 sm:border-l sm:border-border sm:pl-6">
                        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                          Estimated cost
                        </p>
                        {estimate.isValid ? (
                          <>
                            <p className="text-2xl font-bold text-primary">
                              {formatPKR(estimate.totalLow)} – {formatPKR(estimate.totalHigh)}
                            </p>
                            <ReviewRow label="Per piece" value={formatPKR(estimate.perPiece)} />
                            <ReviewRow
                              label="Volume discount"
                              value={`${estimate.discountPercent}%`}
                            />
                            <ReviewRow label="Production time" value={estimate.tierDays} />
                            <p className="text-xs text-muted-foreground italic">
                              Final quote confirmed by our team within 24 hours.
                            </p>
                          </>
                        ) : (
                          <p className="text-sm text-destructive">
                            Complete steps 2–3 to see your estimate.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Footer navigation */}
            <div className="sticky bottom-0 z-10 -mx-6 -mb-6 px-6 pb-6 pt-4 flex justify-between gap-3 bg-card">
              <Button type="button" variant="outline" onClick={handleBack} disabled={step === 1}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back
              </Button>
              {step < STEPS.length ? (
                <Button type="button" onClick={handleContinue}>
                  Continue
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="font-semibold"
                  size="lg"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Submitting…
                    </>
                  ) : (
                    <>
                      <Send className="size-4" aria-hidden="true" />
                      Submit Quote Request
                    </>
                  )}
                </Button>
              )}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
