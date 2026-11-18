// ---------------------------------------------------------------------------
// Business constants — Al-Rahman Printing Press
// ---------------------------------------------------------------------------

export const COMPANY = {
  name: 'Al-Rahman Printing Press',
  domain: 'alrahmanprintingpress.com',
  tagline: 'Custom Apparel. Printed Bold.',
  phoneDisplay: '+92 300 123 4567',
  whatsapp: '923001234567',
  email: 'orders@alrahmanprintingpress.com',
  address: 'Plot 42, Industrial Estate, Kot Lakhpat, Lahore, Pakistan',
  hours: 'Mon – Sat: 9:00 AM – 8:00 PM',
  mapEmbed:
    'https://maps.google.com/maps?q=Kot%20Lakhpat%20Industrial%20Estate%20Lahore&t=&z=13&ie=UTF8&iwloc=&output=embed',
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
