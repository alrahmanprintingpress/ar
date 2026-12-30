"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CartDrawer from "@/components/cart/cart-drawer";
import WhatsAppButton from "@/components/whatsapp-button";
import HomePage from "@/components/home/home-page";
import StoreView from "@/components/store/store-view";
import ProductDetail from "@/components/store/product-detail";
import CheckoutView from "@/components/checkout/checkout-view";
import QuoteWizard from "@/components/quote/quote-wizard";
import ContactSection from "@/components/contact/contact-section";

// Payment Overlay Component
import PaymentPendingOverlay from "@/components/payment-pending-overlay";

// Flag to toggle hold: true = payment notice, false = normal website
const IS_PAYMENT_PENDING = false;

export default function AppShell({ products }: { products: Product[] }) {
  const view = useAppStore((s) => s.view);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      {/* 1. Header & Main Website */}
      <Header />
      <main className="flex-1">
        {view === "home" && <HomePage products={products} />}
        {view === "store" && <StoreView products={products} />}
        {view === "product" && <ProductDetail products={products} />}
        {view === "checkout" && <CheckoutView />}
        {view === "quote" && <QuoteWizard />}
        {view === "contact" && <ContactSection />}
      </main>
      <Footer />
      <CartDrawer />
      <WhatsAppButton />

      {/* 2. Unskippable Payment Overlay */}
      {IS_PAYMENT_PENDING && <PaymentPendingOverlay />}
    </div>
  );
}
