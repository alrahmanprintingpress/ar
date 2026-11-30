"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { Menu, Printer, Search, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import ThemeToggle from "@/components/theme-toggle";
import { useAppStore, cartCount } from "@/lib/store";
import { goToSection } from "@/lib/anchor";
import type { View } from "@/lib/types";

const NAV_ITEMS: { label: string; view: View }[] = [
  { label: "Home", view: "home" },
  // { label: 'Retail Store', view: 'store' },
  { label: "Bulk Orders", view: "quote" },
  { label: "Contact", view: "contact" },
];

export default function Header() {
  const view = useAppStore((s) => s.view);
  const navigate = useAppStore((s) => s.navigate);
  const setCartOpen = useAppStore((s) => s.setCartOpen);
  const setStoreSearch = useAppStore((s) => s.setStoreSearch);
  const items = useAppStore((s) => s.items);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  // Cart count comes from the persisted (localStorage) store — wait for
  // hydration before rendering it to avoid a server/client mismatch.
  const emptySubscribe = () => () => {};
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const count = mounted ? cartCount(items) : 0;

  const go = (target: View) => {
    setMobileOpen(false);
    navigate(target);
  };

  const services = () => {
    setMobileOpen(false);
    goToSection("services");
  };

  const submitSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStoreSearch(query.trim());
    navigate("store");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur-md">
      {/* Row 1 — brand, search, actions */}
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => go("home")}
          className="flex shrink-0 items-center gap-2.5 focus-visible:outline-none"
          aria-label="Al-Rahman Printing Press — go to homepage"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary font-bold text-lg text-primary-foreground">
            AR
          </span>
          <span className="hidden flex-col items-start leading-none sm:flex">
            <span className="text-lg font-bold tracking-tight">Al-Rahman</span>
            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
              Printing Press
            </span>
          </span>
        </button>

        {/* Search bar (desktop) */}
        <form
          onSubmit={submitSearch}
          role="search"
          className="hidden min-w-0 flex-1 justify-center md:flex"
        >
          <div className="relative w-full max-w-xl">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search t-shirts, hoodies, caps…"
              aria-label="Search products"
              className="h-10 rounded-lg pr-24"
            />
            <Button
              type="submit"
              size="sm"
              className="absolute right-1 top-1/2 h-8 -translate-y-1/2 rounded-md px-4"
            >
              <Search className="size-4" aria-hidden="true" />
              Search
            </Button>
          </div>
        </form>

        {/* Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-0">
          <ThemeToggle />

          <Button
            type="button"
            size="sm"
            className="hidden font-semibold lg:inline-flex"
            onClick={() => go("quote")}
          >
            <Printer className="size-4" aria-hidden="true" />
            Bulk Quote
          </Button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
          >
            <ShoppingBag className="size-5" aria-hidden="true" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">
                {count}
              </span>
            )}
          </button>

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-72 border-border bg-card p-0"
            >
              <SheetHeader className="border-b border-border p-4 text-left">
                <SheetTitle className="text-lg font-bold tracking-tight">
                  Menu
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Site navigation menu
                </SheetDescription>
              </SheetHeader>
              <nav
                className="flex flex-col gap-1 p-3"
                aria-label="Mobile navigation"
              >
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.view}
                    type="button"
                    onClick={() => go(item.view)}
                    className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      view === item.view
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={services}
                  className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  Services
                </button>
                <div className="flex items-center justify-between px-1 pt-3">
                  <span className="text-xs font-medium text-muted-foreground">
                    Theme
                  </span>
                  <ThemeToggle />
                </div>
                <div className="px-1 pt-3">
                  <Button
                    type="button"
                    className="w-full font-semibold"
                    onClick={() => go("quote")}
                  >
                    <Printer className="size-4" aria-hidden="true" />
                    Get Bulk Quote
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Row 2 — nav links (desktop) */}
      <nav
        className="hidden border-t border-border md:block"
        aria-label="Main navigation"
      >
        <div className="mx-auto flex h-11 max-w-7xl items-center gap-1 px-4 sm:px-6 lg:px-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => go(item.view)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                view === item.view
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={services}
            className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Services
          </button>
          <span className="ml-auto text-xs text-muted-foreground">
            Free delivery on orders over Rs 5,000
          </span>
        </div>
      </nav>
    </header>
  );
}
