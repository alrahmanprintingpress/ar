// ---------------------------------------------------------------------------
// Business constants — Al-Rahman Printing Press
// ---------------------------------------------------------------------------

/**
 * Asset cache-buster appended to every photo URL. Bump when brand imagery is
 * replaced so browsers fetch the fresh files instead of stale cache entries.
 */
export const IMAGE_VERSION = '?v=2'

export const COMPANY = {
  name: 'Al-Rahman Printing Press',
  domain: 'alrahmanprintingpress.com',
  tagline: 'Custom Apparel. Printed Bold.',
  phoneDisplay: '+92 321 8427312',
  phoneDial: '+923218427312',
  whatsappDisplay: '+92 328 4518600',
  whatsapp: '923284518600',
  email: 'orders@alrahmanprintingpress.com',
  address: 'Plot 42, Industrial Estate, Kot Lakhpat, Lahore, Pakistan',
  hours: 'Mon – Sat: 9:00 AM – 8:00 PM',
  // Placeholder Google Maps embed — replace q= with your exact business pin later.
  mapEmbed:
    'https://maps.google.com/maps?q=Kot%20Lakhpat%20Industrial%20Estate%20Lahore&t=&z=14&ie=UTF8&iwloc=&output=embed',
  ceoName: 'Muhammad Rahman',
  ceoTitle: 'Founder & CEO, Al-Rahman Printing Press',
  ceoImage: '/images/ceo.jpg',
} as const

export const FREE_SHIPPING_THRESHOLD = 5000
export const SHIPPING_FLAT_RATE = 250

export const CATEGORIES = ['All', 'T-Shirts', 'Hoodies', 'Polos', 'Caps', 'Jerseys', 'Accessories'] as const

export const BANK_DETAILS = {
  bank: 'Meezan Bank Limited',
  accountTitle: 'Al-Rahman Printing Press',
  accountNumber: '0123-0104859201',
  iban: 'PK36 MEZN 0001 2301 0485 9201',
} as const
