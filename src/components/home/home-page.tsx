"use client";

import type { Product } from "@/lib/types";

import Hero from "./hero";
import CeoMessage from "./ceo-message";
import Services from "./services";
import TrustBar from "./trust-bar";
import Portfolio from "./portfolio";
import Process from "./process";
import B2bBanner from "./b2b-banner";
import RetailPreview from "./retail-preview";
import Testimonials from "./testimonials";
import CtaBanner from "./cta-banner";

export default function HomePage({ products }: { products: Product[] }) {
  return (
    <main>
      <Hero />
      <CeoMessage />
      <Services />
      <TrustBar />
      <Portfolio />
      <Process />
      <B2bBanner />
      <RetailPreview products={products} />
      <Testimonials />
      <CtaBanner />
    </main>
  );
}
