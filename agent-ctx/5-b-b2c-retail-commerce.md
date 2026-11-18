# Task 5-b — B2C Retail Commerce Modules (Store, Product, Cart, Checkout)

## Summary
Built the five B2C retail commerce view components for Al-Rahman Printing Press per spec. All files are `'use client'`, default-exported, strict-typed, ESLint + `tsc --noEmit` clean, orange-only accent, no emojis, no console.log.

## Files created (exactly the 5 owned files; nothing else touched)
1. `src/components/store/store-view.tsx` — header (eyebrow / EXCLUSIVE DROPS / drop copy), category chips (CATEGORIES), search input with icon, sort Select (featured / price-asc / price-desc / rating), useMemo filtering (category + case-insensitive name search + sort), "{n} products" count line, responsive grid `1/2/3/4` of ProductCard with stagger index, SearchX empty state with reset-filters.
2. `src/components/store/product-card.tsx` — accessible card div (`role="button"`, tabIndex, Enter/Space), Image fill + group-hover:scale-105, LIMITED RUN / ONLY {n} LEFT / -{percent}% badges, quick-add circular button (stopPropagation on click AND keydown, sizes[1] ?? 'M', colors[0] ?? 'Default', toast + opens drawer), motion fade-up stagger by index.
3. `src/components/store/product-detail.tsx` — breadcrumbs + ghost Back, PackageX fallback, 2-col layout, discount badge, stars, SAVE badge, COLOR swatches with exact COLOR_HEX map (fallback #3f3f46, selected border-primary + inset ring), SIZE chips, QUANTITY stepper clamped 1..min(99, stock) with stock/Out-of-stock line, Add to Cart / Buy It Now CTAs, trust row, Fabric & Care Accordion, related products (same category first, then others, slice 4) with manual `window.scrollTo({ top: 0 })`.
4. `src/components/cart/cart-drawer.tsx` — controlled Sheet (right), p-0 flex-col, sr-only SheetDescription, empty state, line items (image, color/size, qty stepper via updateQuantity, Trash2 remove), free-shipping Progress under Rs 5,000 else "You've unlocked FREE delivery", subtotal, Proceed to Checkout -> navigate('checkout') (navigate auto-closes drawer).
5. `src/components/checkout/checkout-view.tsx` — success screen (reference box, bank-details card when BANK_TRANSFER via BANK_DETAILS), empty-cart screen, lg:grid-cols-5 form: Contact & Delivery (name/phone/email/address/city Select) + RadioGroup payment cards (COD / BANK_TRANSFER), regex + length validation with inline destructive errors + toast.error, order summary (max-h-56 scroll, Subtotal / Shipping FREE-or-250 / Total), POST `/api/orders` wrapped in try/catch, glow-primary submit with Loader2 spinner, Lock reassurance row.

## Contracts consumed (imported, never modified)
- `@/lib/types` (Product, CartItem, OrderPayload, OrderResponse), `@/lib/store` (useAppStore, cartCount, cartSubtotal), `@/lib/constants` (CATEGORIES, FREE_SHIPPING_THRESHOLD, SHIPPING_FLAT_RATE, BANK_DETAILS), `@/lib/format` (formatPKR), `@/lib/utils` (cn), `@/components/ui/*` (Badge, Button, Input, Select, Accordion, Sheet, Progress, Label, RadioGroup, Separator, Textarea).
- API: POST `/api/orders` -> `{ success, reference, total } | { success, error }` (relative URL, JSON, try/catch, toast.error on failure).

## Notes / decisions for downstream agents
- Views include their own `px-4 sm:px-6 sm:py-10 lg:px-8` vertical/horizontal padding; AppShell (5-a) may render views inside a plain `<main>` — if it adds its own container padding, remove padding here or keep it, minor duplication only.
- ProductDetail resets color/size/qty via the render-phase "previous value" pattern keyed on `product.id` (detail -> detail navigation resets selections correctly; no useEffect needed).
- ProductCard accepts optional `index` prop for stagger delay (capped at 0.4s) — `<ProductCard product={p} />` alone still works.
- CartDrawer expects to be mounted ONCE at the app-shell level; views never render it.
- Integration points for 5-a shell: `{view === 'store' && <StoreView products={products} />}`, `view === 'product'` -> `<ProductDetail products={products} />`, `view === 'checkout'` -> `<CheckoutView />`, plus a single `<CartDrawer />`.

## Verification
- `bun run lint` — 0 errors.
- `bunx tsc --noEmit` — only pre-existing errors in `examples/` and `skills/` (not owned by this task); all 5 new components type-clean.
- dev.log — server compiles/serves fine, no errors from these modules.
