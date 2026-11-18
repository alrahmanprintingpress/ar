# Task 5-c — B2B Quotation Wizard + Contact Module

## Summary
Built the B2B multi-step quotation wizard and the contact page module for Al-Rahman Printing Press per spec. Both files are `'use client'`, default-exported, strict-typed (no `any`), ESLint + `tsc --noEmit` clean, orange-only accent (no blue/indigo/purple), no emojis, no console.log, all icon-only/aria-sensitive elements labeled.

## Files created (exactly the 2 owned files; nothing else touched)
1. `src/components/quote/quote-wizard.tsx`
   - Centered page header: eyebrow `B2B BULK ORDERS`, `font-display uppercase text-4xl` H1 `REQUEST A QUOTE`, sub copy about live estimate + formal quote in 24h.
   - Progress header: 4 step labels (`Your Business / Garment & Fabric / Print & Quantity / Design & Review`) with numbered circles (completed = filled primary + Check icon, current = primary outline, upcoming = muted), labels `hidden sm:flex`, mobile shows `Step {n}/4` text-xs muted, shadcn `Progress value={step/4*100}` `h-2 mt-3`, `aria-current="step"` on active.
   - State: `step` (1–4), `reference (string|null)`, full form object (companyName, contactName, email, phone, garmentType, fabricQuality, printingMethod, quantity-as-string, printColors=1, placements[], notes, designFile url|null, designFileName|null), `touched`, `attempted`, `submitting`, `uploading`.
   - `estimate = useMemo(estimateQuote(...))` computed from empty defaults (isValid=false, zeros) until steps 2–3 completed.
   - STEP 1: Company/Name/Email/Phone in `grid sm:grid-cols-2`, inline `text-destructive text-xs mt-1` errors shown when touched or Continue attempted; email `/^\S+@\S+\.\S+$/`, phone `/^[0-9+\-\s]{10,15}$/`.
   - STEP 2: garment radio-card grid `grid-cols-2 sm:grid-cols-3 lg:grid-cols-5` with existing lucide icons T-Shirt→Shirt, Polo→BadgeCheck, Hoodie→Package, Cap→HardHat, Custom→Wand2 (selected `border-primary bg-primary/10`); fabric quality 3 cards with the exact Economy/Standard/Premium descriptors.
   - STEP 3: 4 vertical method rows with descriptions (Screen Printing→Layers, Sublimation→Droplets, DTF→Sparkles, Embroidery→Award), quantity Input + preset chips (QUANTITY_PRESETS, rounded-full, selected bg-primary), MOQ validation message, printColors Select 1–6 (disabled for Sublimation/DTF with the exact "Full-color methods don't need color counts" hint), placement toggle chips (PLACEMENT_OPTIONS, aria-pressed), live estimate banner when `estimate.isValid` (`bg-primary/10 border-primary/30`: per-pc bold primary, total range, `{discountPercent}% volume discount` + `{tierDays} production` secondary Badges).
   - STEP 4: dashed upload zone (`label htmlFor` + `sr-only` input, accept `.png,.jpg,.jpeg,.webp,.pdf,.ai,.psd,.svg,.zip`), size guard 10MB toast.error, `POST /api/upload` FormData with Loader2 uploading row, success row (FileCheck2 + name + `Attached` Badge), re-upload replaces (input value reset); Notes Textarea; review card `border-primary/30 bg-primary/5 grid sm:grid-cols-2` — left: Garment/Method/Quantity/Fabric/Placements (`—` fallback)/Colors (Full color for sublimation/DTF); right: `text-ink-gradient` 2xl range, per piece / volume discount / production rows, italic 24h line, destructive "Complete steps 2–3 to see your estimate." fallback.
   - Footer nav: `sticky bottom-0` full-bleed bar inside the card (bg-card), outline Back (disabled step 1, ArrowLeft), Continue (per-step gating via validators, ArrowRight), step 4 = `glow-primary` size-lg submit (Send icon, Loader2 `Submitting…` while posting).
   - Submit: `POST /api/quotes` with all typed fields (quantity int, printColors int — value still sent for full-color methods, placements array, `notes`/`designFile` as undefined when empty) → success sets reference + toast; failure toast.error. Wrapped in try/catch/finally.
   - Submitted state: motion fade card, BadgeCheck `size-16 text-primary`, `font-display uppercase text-3xl` title, mono `ARQ-XXXXXX` reference box (`bg-primary/10 text-primary tracking-widest`), "Keep this reference for tracking.", outline `Back to Home` → `navigate('home')`, primary `Shop Retail Drops` → `navigate('store')`.
   - Step transitions: `AnimatePresence mode="wait"`, `motion.div key={step}`, initial `{opacity:0,x:24}`, animate `{opacity:1,x:0}`, exit `{opacity:0,x:-24}`, duration 0.35. Smooth scroll to wizard top on step change.

2. `src/components/contact/contact-section.tsx`
   - Header: eyebrow `GET IN TOUCH`, H1 `CONTACT THE PRESS`, sub copy.
   - `grid gap-8 lg:grid-cols-2`; left column staggered motion fade-up:
     - Info cards `grid sm:grid-cols-2 gap-4` (bg-card border-white/10 rounded-xl p-5, icons in `size-10 rounded-lg bg-primary/10 text-primary`): Phone (`tel:` link from COMPANY.phoneDisplay), WhatsApp Business (`https://wa.me/...` with encoded greeting, target _blank, group-hover text-primary), Email (mailto), Hours, full-width `sm:col-span-2` Factory & office address.
     - Map: rounded-xl overflow-hidden border-white/10, iframe `COMPANY.mapEmbed` with title, `h-64 sm:h-72`, `style={{border:0}}`, lazy, allowFullScreen, referrerPolicy.
   - Right column: form Card (`font-display uppercase text-xl` title "SEND US A MESSAGE"), `noValidate` form: Name*, Email*, Phone (optional), Subject Select (5 exact options, default "Bulk order inquiry"), Message Textarea rows 5. Submit-time validation (name>=2, email regex, message>=10) with inline destructive errors that clear on edit; `POST /api/contact` with phone/subject as undefined when empty → `toast.success("Message sent! We'll get back to you within 24 hours.")` + form reset, else `toast.error(error ?? 'Failed to send. Please try again.')`; w-full uppercase submit with Send icon, Loader2 `Sending…` while sending.
   - Reassurance row under form: ShieldCheck icon + "Your details stay private. We respond within 24 hours on working days." text-xs muted.

## Contracts consumed (imported, never modified)
- `@/lib/pricing` (estimateQuote, QUANTITY_PRESETS, GARMENT_TYPES, PRINT_METHODS, FABRIC_QUALITIES, PLACEMENT_OPTIONS, MOQ), `@/lib/format` (formatPKR), `@/lib/store` (useAppStore selector for navigate), `@/lib/constants` (COMPANY), `@/lib/utils` (cn), shadcn `@/components/ui/*` (Badge, Button, Card, Input, Label, Progress, Select, Textarea), `sonner` (toast), `framer-motion` (AnimatePresence/motion), `lucide-react` (verified all 20 icon names exist in installed v0.525.0).
- APIs: `POST /api/quotes` → `{ success, reference } | { success:false, error }`; `POST /api/upload` (multipart "file") → `{ success, url } | { success:false, error }`; `POST /api/contact` → `{ success } | { success:false, error }`. All relative URLs, JSON where specified, try/catch, toast on failure.

## Notes / decisions for downstream agents
- Both components are self-contained page views: they render their own `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16` container + `grid-backdrop` section — the app shell (5-a) can mount them directly (`{view === 'quote' && <QuoteWizard />}`, `{view === 'contact' && <ContactSection />}`).
- Helper components (`Field`, `ReviewRow`, `InfoCard`, `ContactField`) are module-private; nothing is exported besides the default.
- Wizard keeps `printColors` value even when disabled for Sublimation/DTF (per spec: "still send value"); review shows "Full color" for those methods.
- Upload state (url + original filename) lives in form state and is submitted as `designFile` with the quote; nothing else persisted.
- `/agent-ctx` is not creatable at filesystem root (root-owned, sudo unavailable) — records live in `/home/z/my-project/agent-ctx` alongside 5-a and 5-b records.

## Verification
- `bun run lint` — 0 errors.
- `bunx tsc --noEmit` — only pre-existing errors in `examples/` and `skills/` (not owned by this task); both new components type-clean.
- dev.log — server compiles fine; these views compile once mounted by the shell (they are not yet imported by any route, by design of the file-ownership split).
