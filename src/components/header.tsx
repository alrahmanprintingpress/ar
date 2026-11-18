'use client'

import { useEffect, useState } from 'react'
import { Menu, Printer, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { useAppStore, cartCount } from '@/lib/store'
import { goToSection } from '@/lib/anchor'
import type { View } from '@/lib/types'

const NAV_ITEMS: { label: string; view: View }[] = [
  { label: 'Home', view: 'home' },
  { label: 'Retail Store', view: 'store' },
  { label: 'Bulk Orders', view: 'quote' },
  { label: 'Contact', view: 'contact' },
]

export default function Header() {
  const view = useAppStore((s) => s.view)
  const navigate = useAppStore((s) => s.navigate)
  const setCartOpen = useAppStore((s) => s.setCartOpen)
  const items = useAppStore((s) => s.items)
  const [mobileOpen, setMobileOpen] = useState(false)
  // Cart count comes from the persisted (localStorage) store — wait for
  // hydration before rendering it to avoid a server/client mismatch.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const count = mounted ? cartCount(items) : 0

  const go = (target: View) => {
    setMobileOpen(false)
    navigate(target)
  }

  const services = () => {
    setMobileOpen(false)
    goToSection('services')
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => go('home')}
          className="flex items-center gap-2.5 focus-visible:outline-none"
          aria-label="Al-Rahman Printing Press — go to homepage"
        >
          <span className="flex size-9 items-center justify-center rounded-md bg-primary font-display text-lg font-bold text-primary-foreground">
            AR
          </span>
          <span className="flex flex-col items-start leading-none">
            <span className="font-display text-lg font-bold uppercase tracking-wide">
              Al-Rahman
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
              Printing Press
            </span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => go(item.view)}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none ${
                view === item.view
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={services}
            className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none"
          >
            Services
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            className="hidden font-semibold uppercase tracking-wide md:inline-flex"
            onClick={() => go('quote')}
          >
            <Printer className="size-4" />
            Get Bulk Quote
          </Button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative rounded-md p-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none"
            aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
          >
            <ShoppingBag className="size-5" />
            {count > 0 && (
              <Badge className="absolute -right-1.5 -top-1.5 min-w-5 justify-center rounded-full bg-primary px-1.5 py-0 text-[10px] font-bold text-primary-foreground">
                {count}
              </Badge>
            )}
          </button>

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="rounded-md p-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none md:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-72 border-white/10 bg-background p-0"
            >
              <SheetHeader className="border-b border-white/10 p-4 text-left">
                <SheetTitle className="font-display uppercase tracking-wide">
                  Menu
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Site navigation menu
                </SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col gap-1 p-3" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.view}
                    type="button"
                    onClick={() => go(item.view)}
                    className={`rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      view === item.view
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={services}
                  className="rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  Services
                </button>
                <div className="px-1 pt-3">
                  <Button
                    type="button"
                    className="w-full font-semibold uppercase tracking-wide"
                    onClick={() => go('quote')}
                  >
                    <Printer className="size-4" />
                    Get Bulk Quote
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
