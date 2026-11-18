# Task 5-a — Homepage Sections (Al-Rahman Printing Press)

## Status: COMPLETE

## Files Created (all in /home/z/my-project/src/components/home/)
1. home-page.tsx — composes Hero, TrustBar, Services, Portfolio, Process, B2bBanner, RetailPreview, Testimonials, CtaBanner (wrapped in `<main>`)
2. hero.tsx — min-h-[88vh] dark hero, /images/hero.png fill+priority, dual gradient overlays, staggered mount animation, Badge outline, H1 "WE PRINT / BOLD.", 2 CTAs (quote/store), 3 trust chips
3. trust-bar.tsx — border-y strip, grid-cols-2 lg:grid-cols-4, 4 stats with icons, text-ink-gradient numbers
4. services.tsx — id="services", 3 service cards (Screen Printing / Sublimation / DTF), stagger reveal, per-card "Get a quote" link-button → navigate('quote')
5. portfolio.tsx — id="portfolio", CSS masonry (.masonry / .masonry-item), 6 items with spec aspect ratios, gradient overlays, method badges, outline CTA → navigate('store')
6. process.tsx — id="process", 4 steps with ghost numbers, dashed lg connector line
7. b2b-banner.tsx — primary/30 border, gradient + grid-backdrop + glow accents, 6 feature checks, mini quote card with 4 spec rows, full-width CTA → navigate('quote')
8. retail-preview.tsx — id="retail", featured products (filter featured, slice 4), full tile markup (LIMITED RUN badge, discount % badge, formatPKR pricing, rating row), tile click → navigate('product', p.id), outline CTA → navigate('store')
9. testimonials.tsx — 3 quote cards, Quote icon, 5 filled stars, name/role footer
10. cta-banner.tsx — id="contact-cta", hero.png bg + bg-black/75 + grid-backdrop, H2 "READY TO PRINT / SOMETHING BOLD?", glow-primary CTA → quote, outline CTA → store, phone + WhatsApp row

## Contracts Used (not modified)
- `@/lib/types` (View, Product), `@/lib/store` (useAppStore navigate), `@/lib/format` (formatPKR)
- shadcn `Button`, `Badge` from `@/components/ui/*`
- Custom utilities from globals.css: font-display, text-ink-gradient, glow-primary, grid-backdrop, masonry, masonry-item

## Verification
- `bunx tsc --noEmit`: zero errors in src/components/home (remaining errors are pre-existing in examples/ and skills/, outside scope)
- `bun run lint`: clean (0 errors, 0 warnings)
- All files 'use client', default exports, no any, no unused imports, no emojis, no blue/indigo/purple, no console.log, no TODOs

## Deviations
1. `FileUpload` icon is not exported by the installed lucide-react version; used `Upload` (equivalent glyph) for Process step 1.
2. Interactive elements implemented as real `<button type="button">` elements (retail tiles, service quote links) instead of div-onClick — required for keyboard accessibility per quality bar.
3. Sections with ids have `scroll-mt-24` for sticky-header-safe anchor scrolling (harmless addition).
