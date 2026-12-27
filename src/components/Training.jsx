import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { advocateData } from "../data/advocateData";

export default function Training() {
  const { sectionVisibility, training } = advocateData;

  // Kept disabled by default until exact programme records are confirmed
  if (!sectionVisibility.showTrainingSection) {
    return null;
  }

  return (
    <section
      id="training"
      className="border-t border-soft-grey bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-14 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.22em] uppercase text-gold-muted">
              {training.eyebrow}
            </span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl lg:text-[2.65rem]">
            {training.heading}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-charcoal/75">
            {training.intro}
          </p>
        </div>

        <ol className="relative border-l border-gold/45 pl-7 sm:pl-10">
          {training.entries.map((entry, idx) => (
            <motion.li
              key={`${entry.location}-${idx}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.25) }}
              className="relative border-b border-soft-grey pb-8 pt-1 last:border-b-0 last:pb-0 [&:not(:first-child)]:pt-7"
            >
              <span
                className="absolute -left-[35px] top-2.5 h-3.5 w-3.5 rounded-full border border-gold bg-navy sm:-left-[47px]"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-navy">
                    <MapPin size={15} className="text-gold-muted" strokeWidth={1.6} aria-hidden="true" />
                    {entry.location}
                  </span>
                  <span className="text-xs text-charcoal/55">{entry.year}</span>
                </div>
                {entry.participationType && (
                  <span className="border border-gold/50 px-2.5 py-0.5 text-[11px] font-medium tracking-[0.12em] uppercase text-navy">
                    {entry.participationType}
                  </span>
                )}
              </div>
              <h3 className="mt-2 font-serif text-2xl font-medium text-navy">
                {entry.programmeName}
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-charcoal/75">
                {entry.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
