'use client'

import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/lib/store'
import { goToSection } from '@/lib/anchor'
import { COMPANY } from '@/lib/constants'
import type { View } from '@/lib/types'

const QUICK_LINKS: { label: string; view: View }[] = [
  { label: 'Home', view: 'home' },
  { label: 'Retail Store', view: 'store' },
  { label: 'Request Bulk Quote', view: 'quote' },
  { label: 'Contact', view: 'contact' },
]

const SERVICE_LINKS = [
  { label: 'Screen Printing', method: 'Screen Printing' },
  { label: 'Sublimation Printing', method: 'Sublimation' },
  { label: 'Digital Heat Transfer (DTF)', method: 'Digital Heat Transfer (DTF)' },
]

export default function Footer() {
  const navigate = useAppStore((s) => s.navigate)

  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-lg font-bold text-primary-foreground">
                AR
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-tight">Al-Rahman</span>
                <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
                  Printing Press
                </span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Custom apparel manufacturing, graphic designing and large-scale
              clothing printing. From 50-piece retail drops to 10,000-piece
              corporate runs — delivered fast, priced factory-direct.
            </p>
            <div className="flex gap-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="rounded-lg border border-border bg-background p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Facebook className="size-4" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="rounded-lg border border-border bg-background p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Instagram className="size-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                aria-label="Email"
                className="rounded-lg border border-border bg-background p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Mail className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer quick links">
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => navigate(link.view)}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Footer services">
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_LINKS.map((s) => (
                <li key={s.label}>
                  <button
                    type="button"
                    onClick={() => goToSection('services')}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {s.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('portfolio')}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Portfolio
                </button>
              </li>
            </ul>
          </nav>

          {/* Contact + payments */}
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              Reach Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <a href={`tel:${COMPANY.phoneDial}`} className="transition-colors hover:text-primary">
                    {COMPANY.phoneDisplay}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <a
                    href={`https://wa.me/${COMPANY.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-primary"
                  >
                    WhatsApp {COMPANY.whatsappDisplay}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="break-all">{COMPANY.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{COMPANY.address}</span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge variant="outline" className="border-border text-[10px] uppercase tracking-wider">
                Cash on Delivery
              </Badge>
              <Badge variant="outline" className="border-border text-[10px] uppercase tracking-wider">
                Bank Transfer
              </Badge>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Al-Rahman Printing Press ·{' '}
            <span className="text-primary">{COMPANY.domain}</span> · All rights
            reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            B2B Bulk Orders · B2C Retail Store · Lahore, Pakistan
          </p>
        </div>
      </div>
    </footer>
  )
}
