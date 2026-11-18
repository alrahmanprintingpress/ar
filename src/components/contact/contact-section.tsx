'use client'

import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { COMPANY } from '@/lib/constants'
import { cn } from '@/lib/utils'

// ---------------------------------------------------------------------------
// Local types
// ---------------------------------------------------------------------------

interface ContactForm {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

type ErrorField = 'name' | 'email' | 'message'

interface ContactResponse {
  success: boolean
  error?: string
}

interface InfoCardProps {
  icon: LucideIcon
  label: string
  value: string
  href?: string
  className?: string
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const SUBJECTS = [
  'Bulk order inquiry',
  'Retail order support',
  'Design services',
  'Partnership',
  'Other',
]

const EMAIL_REGEX = /^\S+@\S+\.\S+$/

const WHATSAPP_LINK = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
  'Hi Al-Rahman Printing Press! I have an inquiry.'
)}`

const TEL_LINK = `tel:${COMPANY.phoneDisplay.replace(/\s/g, '')}`

const INITIAL_CONTACT_FORM: ContactForm = {
  name: '',
  email: '',
  phone: '',
  subject: 'Bulk order inquiry',
  message: '',
}

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function InfoCard({ icon: Icon, label, value, href, className }: InfoCardProps) {
  const inner = (
    <>
      <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
        <span
          className={cn(
            'block text-sm font-medium truncate',
            href && 'group-hover:text-primary transition-colors'
          )}
        >
          {value}
        </span>
      </span>
    </>
  )

  const base = cn(
    'flex items-start gap-3 rounded-xl border border-white/10 bg-card p-5 transition-colors min-w-0',
    href && 'group cursor-pointer hover:border-primary/40',
    className
  )

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('https') ? '_blank' : undefined}
        rel={href.startsWith('https') ? 'noreferrer' : undefined}
        className={base}
      >
        {inner}
      </a>
    )
  }

  return <div className={base}>{inner}</div>
}

interface ContactFieldProps {
  id: string
  label: string
  error?: string
  required?: boolean
  children: ReactNode
}

function ContactField({ id, label, error, required, children }: ContactFieldProps) {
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

// ---------------------------------------------------------------------------
// ContactSection
// ---------------------------------------------------------------------------

export default function ContactSection() {
  const [form, setForm] = useState<ContactForm>(INITIAL_CONTACT_FORM)
  const [errors, setErrors] = useState<Partial<Record<ErrorField, string>>>({})
  const [sending, setSending] = useState(false)

  const update = (key: keyof ContactForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (key !== 'name' && key !== 'email' && key !== 'message') return prev
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const validate = (data: ContactForm): Partial<Record<ErrorField, string>> => {
    const result: Partial<Record<ErrorField, string>> = {}
    if (data.name.trim().length < 2) result.name = 'Please enter your name'
    if (!EMAIL_REGEX.test(data.email.trim())) result.email = 'Enter a valid email address'
    if (data.message.trim().length < 10)
      result.message = 'Message should be at least 10 characters'
    return result
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validation = validate(form)
    setErrors(validation)
    if (Object.keys(validation).length > 0) return
    setSending(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || undefined,
          subject: form.subject || undefined,
          message: form.message.trim(),
        }),
      })
      const data: ContactResponse = await res.json()
      if (res.ok && data.success) {
        toast.success("Message sent! We'll get back to you within 24 hours.")
        setForm(INITIAL_CONTACT_FORM)
        setErrors({})
      } else {
        toast.error(data.error ?? 'Failed to send. Please try again.')
      }
    } catch {
      toast.error('Failed to send. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="grid-backdrop">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <header className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
            Get in Touch
          </p>
          <h1 className="font-display uppercase text-4xl mt-2">Contact the Press</h1>
          <p className="text-muted-foreground mt-3">
            Questions, custom projects, or partnership inquiries — we reply fast.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* LEFT — contact info + map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={Phone} label="Call us" value={COMPANY.phoneDisplay} href={TEL_LINK} />
              <InfoCard
                icon={MessageCircle}
                label="Chat instantly"
                value="WhatsApp Business"
                href={WHATSAPP_LINK}
              />
              <InfoCard
                icon={Mail}
                label="Email us"
                value={COMPANY.email}
                href={`mailto:${COMPANY.email}`}
              />
              <InfoCard icon={Clock} label="Working hours" value={COMPANY.hours} />
              <InfoCard
                icon={MapPin}
                label="Factory & office"
                value={COMPANY.address}
                className="sm:col-span-2"
              />
            </div>

            <div className="rounded-xl overflow-hidden border border-white/10">
              <iframe
                src={COMPANY.mapEmbed}
                title="Al-Rahman Printing Press location"
                className="w-full h-64 sm:h-72"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* RIGHT — contact form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="border-white/10 rounded-xl p-6 gap-5">
              <h2 className="font-display uppercase text-xl">Send Us a Message</h2>
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <ContactField
                    id="contact-name"
                    label="Name"
                    required
                    error={errors.name}
                  >
                    <Input
                      id="contact-name"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                    />
                  </ContactField>
                  <ContactField
                    id="contact-email"
                    label="Email"
                    required
                    error={errors.email}
                  >
                    <Input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                    />
                  </ContactField>
                  <ContactField id="contact-phone" label="Phone (optional)">
                    <Input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder="+92 3XX XXXXXXX"
                    />
                  </ContactField>
                  <ContactField id="contact-subject" label="Subject">
                    <Select value={form.subject} onValueChange={(value) => update('subject', value)}>
                      <SelectTrigger id="contact-subject" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {SUBJECTS.map((subject) => (
                          <SelectItem key={subject} value={subject}>
                            {subject}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </ContactField>
                </div>

                <ContactField
                  id="contact-message"
                  label="Message"
                  required
                  error={errors.message}
                >
                  <Textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Tell us about your requirements — quantities, deadlines, delivery city, etc."
                    aria-invalid={Boolean(errors.message)}
                  />
                </ContactField>

                <Button type="submit" className="w-full uppercase" disabled={sending}>
                  {sending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="size-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="size-4 text-primary shrink-0" aria-hidden="true" />
                <p>
                  Your details stay private. We respond within 24 hours on working days.
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
