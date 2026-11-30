// ---------------------------------------------------------------------------
// Business constants — Al-Rahman Printing Press
// ---------------------------------------------------------------------------

/**
 * Asset cache-buster appended to every photo URL. Bump when brand imagery is
 * replaced so browsers fetch the fresh files instead of stale cache entries.
 */
export const IMAGE_VERSION = "?v=2";

export const COMPANY = {
  name: "Al-Rahman Printing Press",
  domain: "alrahmanprintingpress.com",
  tagline: "Custom Apparel. Printed Bold.",
  phoneDisplay: "+92 321 8427312",
  phoneDial: "+923218427312",
  whatsappDisplay: "+92 328 4518600",
  whatsapp: "923284518600",
  email: "orders@alrahmanprintingpress1.com",
  address: "Plot 548, Block C Pak-Arab Housing Scheme, Lahore, Pakistan",
  hours: "Mon – Sat: 9:00 AM – 8:00 PM",
  // Placeholder Google Maps embed — replace q= with your exact business pin later.
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13616.104385904804!2d74.34701655!3d31.4409485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919070077e42bf5%3A0xc54d1934078c9a06!2sAl%20rahman%20printing%20press!5e0!3m2!1sen!2s!4v1795599670973!5m2!1sen!2s",
  ceoName: "ASAD ULLAH",
  ceoTitle: "Founder & CEO, Al-Rahman Printing Press",
  ceoImage: "/images/ceo-asad.jpg",
} as const;

export const FREE_SHIPPING_THRESHOLD = 5000;
export const SHIPPING_FLAT_RATE = 250;

export const CATEGORIES = [
  "All",
  "T-Shirts",
  "Hoodies",
  "Polos",
  "Caps",
  "Jerseys",
  "Accessories",
] as const;

export const BANK_DETAILS = {
  bank: "Meezan Bank Limited",
  accountTitle: "Al-Rahman Printing Press",
  accountNumber: "0123-0104859201",
  iban: "PK36 MEZN 0001 2301 0485 9201",
} as const;
