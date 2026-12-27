import React from "react";
import { motion } from "framer-motion";
import { advocateData } from "../data/advocateData";

export default function About() {
  const { about, advocate } = advocateData;

  return (
    <section id="about" className="bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Secondary Authentic Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[400px] lg:mx-0">
              <div
                className="pointer-events-none absolute -bottom-3 -left-3 h-24 w-24 border-b border-l border-gold/65"
                aria-hidden="true"
              />
              <div className="overflow-hidden border border-soft-grey bg-white p-2 shadow-[0_16px_40px_-24px_rgba(16,29,50,0.22)]">
                <picture>
                  <source srcSet={advocate.images.about.webp} type="image/webp" />
                  <img
                    src={advocate.images.about.fallback}
                    alt={advocate.images.about.alt}
                    width="864"
                    height="1152"
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[3/4] w-full object-cover object-top"
                  />
                </picture>
              </div>
              <p className="mt-4 text-xs tracking-[0.12em] uppercase text-charcoal/60">
                {advocate.fullName} · {advocate.locationShort}
              </p>
            </div>
          </motion.div>

          {/* Right Editorial Biography & Profile Summary */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] uppercase text-gold-muted">
                {about.eyebrow}
              </span>
            </div>

            <h2 className="font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              {about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.8] text-charcoal/85">
              {about.biographyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Clean Hairline Summary Table */}
            <dl className="mt-10 grid grid-cols-1 border-t border-soft-grey sm:grid-cols-2 sm:gap-x-8">
              {about.summaryFields.map((field) => (
                <div
                  key={field.label}
                  className="border-b border-soft-grey py-4"
                >
                  <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-gold-muted">
                    {field.label}
                  </dt>
                  <dd className="mt-1 font-serif text-xl font-medium text-navy">
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
