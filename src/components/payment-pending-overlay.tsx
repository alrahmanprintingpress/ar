"use client";

import { useState } from "react";
import {
  CreditCard,
  ShieldAlert,
  PhoneCall,
  Receipt,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function PaymentPendingOverlay() {
  const [showDues, setShowDues] = useState(false);

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-background/80 backdrop-blur-md px-4">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 shadow-2xl text-center relative overflow-hidden">
        {/* Top Decorative Alert Banner */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-amber-500" />

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/10 text-amber-500 mb-6">
          <CreditCard className="h-8 w-8" />
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Website Pending Activation
        </h1>

        <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-amber-500">
          Payment Required • Setup Complete
        </p>

        {/* Message Box */}
        <div className="mt-6 rounded-xl bg-muted/60 p-5 border border-border text-left space-y-3">
          <p className="text-base text-foreground font-medium leading-relaxed text-center">
            &ldquo;Sir, kindly payment clear karein, uske baad aapki website
            live ho jayegi.&rdquo;
          </p>
          <div className="h-[1px] bg-border my-2" />
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            Website ka complete setup ready hai. Baqi pending dues clear hote hi
            website ko live aur fully active kar diya jayega.
          </p>
        </div>

        {/* Dues Breakdown Drawer */}
        {showDues && (
          <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-left space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-amber-500 pb-1 border-b border-border">
              <span>Invoice &amp; Dues Summary</span>
              <span>PKR</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total Payment</span>
              <span className="font-semibold text-foreground">Rs. 15,000</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Received</span>
              <span className="font-semibold text-emerald-500">Rs. 0</span>
            </div>
            <div className="h-[1px] bg-border" />
            <div className="flex items-center justify-between text-base font-bold">
              <span className="text-foreground">Remaining Dues</span>
              <span className="text-amber-500">Rs. 15,000</span>
            </div>
          </div>
        )}

        {/* Status & Buttons */}
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <ShieldAlert className="h-4 w-4 text-amber-500" />
            <span>Website is temporarily on hold pending final dues</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
            <button
              type="button"
              onClick={() => setShowDues((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm font-semibold text-secondary-foreground shadow-sm hover:bg-secondary/80 transition-all cursor-pointer"
            >
              <Receipt className="h-4 w-4 text-amber-500" />
              See Your Dues
              {showDues ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>

            <a
              href="https://wa.me/923226869309?text=Assalam-o-Alaikum%2C%20Al-Rahman%20Printing%20Press%20website%20ki%2015%2C000%20PKR%20payment%20clear%20karni%20hai."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-all"
            >
              <PhoneCall className="h-4 w-4" />
              Contact Manager
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
