import type { Metadata } from "next";
import { Geist, Geist_Mono, Oswald } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alrahmanprintingpress.com"),
  title: {
    default: "Al-Rahman Printing Press — Custom Apparel Printing, Designing & Bulk Orders",
    template: "%s | Al-Rahman Printing Press",
  },
  description:
    "Pakistan's bold custom apparel factory. Screen printing, sublimation & DTF with 1000+ pieces daily capacity. Order bulk for business or shop exclusive retail drops. Premium fabrics, factory-direct pricing.",
  keywords: [
    "custom apparel printing",
    "screen printing",
    "sublimation printing",
    "DTF printing",
    "bulk t-shirt printing",
    "corporate uniforms",
    "custom jerseys",
    "Al-Rahman Printing Press",
    "printing press Lahore",
  ],
  authors: [{ name: "Al-Rahman Printing Press" }],
  openGraph: {
    title: "Al-Rahman Printing Press — We Print Bold",
    description:
      "From a single custom tee to 10,000-piece corporate runs. Screen printing, sublimation & DTF under one roof.",
    url: "https://alrahmanprintingpress.com",
    siteName: "Al-Rahman Printing Press",
    type: "website",
    images: [{ url: "/images/hero.png", width: 1440, height: 720 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Al-Rahman Printing Press — We Print Bold",
    description:
      "Custom apparel manufacturing, graphic designing & large-scale clothing printing.",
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
        className={`${geistSans.variable} ${geistMono.variable} ${oswald.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
