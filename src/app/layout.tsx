import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import ThemeProvider from "@/components/theme-provider";
import { COMPANY } from "@/lib/constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://alrahmanprintingpress.com";

// ---------------------------------------------------------------------------
// SEO — keyword-rich metadata targeting local-intent searches such as
// "printing press near me", "t-shirt printing near me", city + service
// combinations, and B2B wholesale queries.
// ---------------------------------------------------------------------------
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Al-Rahman Printing Press — Printing Press Near Me | Custom T-Shirt & Apparel Printing Lahore",
    template: "%s | Al-Rahman Printing Press",
  },
  description:
    "Searching for a printing press near you? Al-Rahman Printing Press Lahore offers custom t-shirt printing, screen printing, sublimation & DTF with 1000+ pieces daily capacity. Shop retail drops online or request a bulk quote — factory-direct prices, fast delivery across Pakistan.",
  keywords: [
    // High-intent local searches
    "printing press near me",
    "t-shirt printing near me",
    "custom t-shirt printing near me",
    "printing shop near me",
    "clothing printing near me",
    "apparel printing near me",
    "shirt printing shop Lahore",
    "printing press Lahore",
    "printing press Pakistan",
    // Services
    "custom t-shirt printing",
    "screen printing services",
    "sublimation printing services",
    "DTF printing Pakistan",
    "digital heat transfer printing",
    "hoodie printing",
    "cap printing",
    "jersey printing",
    "uniform printing",
    "corporate uniforms supplier",
    "custom hoodies Pakistan",
    "custom jerseys Lahore",
    // B2B wholesale intent
    "bulk t-shirt printing",
    "wholesale custom apparel",
    "bulk shirt printing Pakistan",
    "corporate bulk orders",
    "custom apparel manufacturer",
    "clothing manufacturer Lahore",
    "apparel manufacturer Pakistan",
    "promotional shirts printing",
    // Brand
    "Al-Rahman Printing Press",
    "alrahmanprintingpress.com",
    "Al Rahman printing Lahore",
  ],
  authors: [{ name: "Al-Rahman Printing Press" }],
  creator: "Al-Rahman Printing Press",
  publisher: "Al-Rahman Printing Press",
  alternates: { canonical: SITE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "business",
  openGraph: {
    title:
      "Al-Rahman Printing Press — Custom Apparel Printing & Bulk Orders | Lahore",
    description:
      "From a single custom tee to 10,000-piece corporate runs. Screen printing, sublimation & DTF under one roof. Shop retail or request a bulk quote today.",
    url: SITE_URL,
    siteName: "Al-Rahman Printing Press",
    locale: "en_PK",
    type: "website",
    images: [{ url: "/images/hero.png", width: 1440, height: 720 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Al-Rahman Printing Press — Custom Apparel Printing & Bulk Orders",
    description:
      "Custom apparel manufacturing, graphic designing & large-scale clothing printing in Lahore, Pakistan.",
    images: ["/images/hero.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfcfa" },
    { media: "(prefers-color-scheme: dark)", color: "#171410" },
  ],
};

// ---------------------------------------------------------------------------
// JSON-LD structured data — LocalBusiness schema so Google can surface the
// press for "printing press near me" / map-pack searches with phone,
// address, hours and geo.
// ---------------------------------------------------------------------------
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: COMPANY.name,
  url: SITE_URL,
  image: `${SITE_URL}/images/hero.png`,
  logo: `${SITE_URL}/logo.svg`,
  description:
    "Custom apparel printing press in Lahore, Pakistan — screen printing, sublimation, DTF heat transfer, graphic designing and bulk corporate apparel manufacturing.",
  telephone: COMPANY.phoneDial,
  email: COMPANY.email,
  priceRange: "PKR",
  currenciesAccepted: "PKR",
  paymentAccepted: "Cash on Delivery, Bank Transfer",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot 548, Block C Pak-Arab Housing Scheme, Lahore, Pakistan",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 31.4697,
    longitude: 74.3436,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "20:00",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Lahore" },
    { "@type": "Country", name: "Pakistan" },
  ],
  sameAs: ["https://facebook.com", "https://instagram.com"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Printing Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Screen Printing" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Sublimation Printing" },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Heat Transfer (DTF) Printing",
        },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Graphic Designing" },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </body>
    </html>
  );
}
