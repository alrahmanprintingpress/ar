// ---------------------------------------------------------------------------
// Dynamic bulk-quote pricing engine (B2B RFQ live estimate)
// ---------------------------------------------------------------------------

export interface QuoteInput {
  garmentType: string
  printingMethod: string
  quantity: number
  printColors: number
  fabricQuality: string
  placements: string[]
}

interface GarmentSpec {
  base: number
  fabricMultiplier: Record<string, number>
}

const GARMENTS: Record<string, GarmentSpec> = {
  'T-Shirt': { base: 450, fabricMultiplier: { Economy: 1, Standard: 1.15, Premium: 1.35 } },
  Polo: { base: 650, fabricMultiplier: { Economy: 1, Standard: 1.18, Premium: 1.4 } },
  Hoodie: { base: 1200, fabricMultiplier: { Economy: 1, Standard: 1.2, Premium: 1.45 } },
  Cap: { base: 350, fabricMultiplier: { Economy: 1, Standard: 1.12, Premium: 1.3 } },
  'Custom / Other': { base: 600, fabricMultiplier: { Economy: 1, Standard: 1.2, Premium: 1.4 } },
}

const METHODS: Record<string, { multiplier: number; colorRate: number; label: string }> = {
  'Screen Printing': { multiplier: 1, colorRate: 22, label: 'Best for bold, high-volume runs (500+ pcs)' },
  'Sublimation': { multiplier: 1.35, colorRate: 0, label: 'All-over full-color prints, sportswear' },
  'Digital Heat Transfer (DTF)': { multiplier: 1.25, colorRate: 0, label: 'Photo-quality full-color, small runs OK' },
  'Embroidery': { multiplier: 1.5, colorRate: 30, label: 'Premium stitched finish, corporate wear' },
}

// Quantity tier discounts
const TIERS = [
  { min: 5000, discount: 0.22, days: '10–14 days' },
  { min: 1000, discount: 0.15, days: '7–10 days' },
  { min: 500, discount: 0.08, days: '5–7 days' },
  { min: 100, discount: 0, days: '4–5 days' },
  { min: 1, discount: 0, days: '3–4 days' },
]

export const QUANTITY_PRESETS = [250, 500, 1000, 2500, 5000]
export const GARMENT_TYPES = Object.keys(GARMENTS)
export const PRINT_METHODS = Object.keys(METHODS)
export const FABRIC_QUALITIES = ['Economy', 'Standard', 'Premium']
export const PLACEMENT_OPTIONS = ['Front', 'Back', 'Left Sleeve', 'Right Sleeve', 'Nape']

export function tierFor(quantity: number) {
  return TIERS.find((t) => quantity >= t.min) ?? TIERS[TIERS.length - 1]
}

export interface QuoteEstimate {
  perPiece: number
  subtotal: number
  discountPercent: number
  discountAmount: number
  totalLow: number
  totalHigh: number
  tierDays: string
  isValid: boolean
}

export function estimateQuote(input: QuoteInput): QuoteEstimate {
  const garment = GARMENTS[input.garmentType]
  const method = METHODS[input.printingMethod]
  const tier = tierFor(input.quantity)
  const invalid =
    !garment || !method || !input.quantity || input.quantity < 50 || !input.fabricQuality

  if (invalid) {
    return {
      perPiece: 0,
      subtotal: 0,
      discountPercent: 0,
      discountAmount: 0,
      totalLow: 0,
      totalHigh: 0,
      tierDays: tier.days,
      isValid: false,
    }
  }

  const fabricMult = garment.fabricMultiplier[input.fabricQuality] ?? 1
  const placementCount = Math.max(1, input.placements.length)
  const colorRate = method.colorRate * Math.max(1, input.printColors) * placementCount

  const perPiece = Math.round(
    (garment.base * fabricMult * method.multiplier + colorRate) * (1 - tier.discount)
  )
  const subtotal = perPiece * input.quantity
  const discountPercent = tier.discount * 100
  const discountAmount = Math.round(
    garment.base * fabricMult * method.multiplier * tier.discount * input.quantity
  )

  return {
    perPiece,
    subtotal,
    discountPercent,
    discountAmount,
    // Screen printing ±5% tolerance band
    totalLow: Math.round(subtotal * 0.95),
    totalHigh: Math.round(subtotal * 1.05),
    tierDays: tier.days,
    isValid: true,
  }
}

export const MOQ = 50
