import React from "react";
import { motion } from "framer-motion";
import { advocateData } from "../data/advocateData";

export default function Testimonials() {
  const { testimonials } = advocateData;

  return (
    <section
      id="demo-feedback"
      className="border-t border-soft-grey bg-ivory py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] uppercase text-gold-muted">
                {testimonials.eyebrow}
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl">
              {testimonials.heading}
            </h2>
          </div>
          <p className="max-w-md border-l border-gold/65 pl-4 text-xs leading-relaxed text-charcoal/70">
            {testimonials.note}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.items.map((item, idx) => (
            <motion.figure
              key={item.author}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex h-full flex-col justify-between border border-soft-grey bg-white p-7 sm:p-8"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="font-serif text-4xl leading-none text-gold/60" aria-hidden="true">
                    “
                  </span>
                  <span className="border border-gold/45 bg-ivory px-2.5 py-0.5 text-[10px] font-medium tracking-[0.12em] uppercase text-navy">
                    {item.badge}
                  </span>
                </div>
                <blockquote className="text-sm leading-[1.8] text-charcoal/85">
                  {item.quote}
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-soft-grey pt-4">
                <p className="font-serif text-lg font-semibold text-navy">
                  {item.author}
                </p>
                <p className="text-xs text-charcoal/60">{item.category}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
