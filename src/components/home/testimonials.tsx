'use client'

import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

interface Testimonial {
  quote: string
  name: string
  role: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      '500 ordered polo shirts for our annual retreat — embroidery quality is superb and every size was there. Quotes came in one day.',
    name: 'Ahmed Raza',
    role: 'HR Manager, TechCorp Solutions',
  },
  {
    quote:
      'They sublimated full kits for our football club with names and numbers. Colors still pop after a full season of washing.',
    name: 'Bilal Khan',
    role: 'Coach, City FC',
  },
  {
    quote:
      'Ordered two hoodies for myself and ended up recommending them to my whole office. The retail drops are genuinely good designs.',
    name: 'Fatima Noor',
    role: 'Retail Customer',
  },
]

export default function Testimonials() {
  return (
    <section aria-label="Client testimonials" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Trusted By
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase sm:text-4xl">
            Client Stories
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.figure
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, ease: 'easeOut', delay: index * 0.1 }}
              className="flex h-full flex-col rounded-xl border border-white/10 bg-card p-6"
            >
              <Quote aria-hidden="true" className="size-7 text-primary" />
              <div
                aria-label="Rated 5 out of 5 stars"
                className="mt-4 flex items-center gap-1"
                role="img"
              >
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    aria-hidden="true"
                    className="size-4 fill-primary text-primary"
                  />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground/80">
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-4 border-t border-white/10 pt-4">
                <p className="text-sm font-semibold">{testimonial.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{testimonial.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
