"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { Quote } from "lucide-react";

import { COMPANY, IMAGE_VERSION } from "@/lib/constants";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const CEO_MESSAGE = `"When we started in 2012 with a single manual press, our promise was simple — never ship a piece we wouldn't wear ourselves. Today, more than a decade later, that promise runs every shift, every screen and every order. Whether you need one custom tee for yourself or fifty thousand uniforms for your teams, you get the same care, the same fabric honesty and the same factory-direct price. That is how Al-Rahman earned the trust of businesses across Pakistan — and how we intend to keep it."`;

export default function CeoMessage() {
  return (
    <section
      id="ceo-message"
      aria-labelledby="ceo-message-heading"
      className="relative overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background pt-4 pb-8 sm:pt-6 sm:pb-12"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="relative rounded-2xl border border-border bg-card p-6 elevate-card sm:p-8 lg:px-12 lg:py-10"
        >
          {/* Decorative oversized quote mark */}
          <Quote
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 left-6 size-10 rotate-180 text-primary/15 sm:size-14"
          />

          <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
            {/* Portrait */}
            <div className="relative mx-auto size-40 shrink-0 sm:size-48 lg:size-56">
              <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-primary/40 via-primary/10 to-transparent" />
              <div className="relative size-full overflow-hidden rounded-full border border-border bg-secondary">
                <Image
                  src={`${COMPANY.ceoImage}${IMAGE_VERSION}`}
                  alt={`${COMPANY.ceoName} — ${COMPANY.ceoTitle}`}
                  fill
                  sizes="(min-width: 1024px) 224px, (min-width: 640px) 192px, 160px"
                  className="object-cover object-[center_20%]"
                />
              </div>
            </div>

            {/* Message */}
            <div className="min-w-0 text-center sm:text-left">
              <p
                id="ceo-message-heading"
                className="text-xs font-semibold uppercase tracking-[0.22em] text-primary"
              >
                Message from the CEO
              </p>
              <blockquote className="mt-3 text-base leading-relaxed text-foreground/90 sm:text-lg">
                {CEO_MESSAGE}
              </blockquote>

              <figcaption className="mt-5 flex flex-col items-center gap-0.5 sm:items-start">
                <span className="text-2xl font-bold tracking-tight text-foreground">
                  {COMPANY.ceoName}
                </span>
                <span className="text-sm text-muted-foreground">
                  {COMPANY.ceoTitle}
                </span>
              </figcaption>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}