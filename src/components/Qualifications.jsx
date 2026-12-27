import React from "react";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Landmark, FileBadge2 } from "lucide-react";
import { advocateData } from "../data/advocateData";

const ICONS = [
  GraduationCap,
  BookOpen,
  Landmark,
  FileBadge2,
  FileBadge2,
  BookOpen,
  Landmark,
  GraduationCap
];

export default function Qualifications() {
  const { qualifications } = advocateData;

  return (
    <section
      id="qualifications"
      className="border-y border-soft-grey bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="lg:sticky lg:top-28">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.22em] uppercase text-gold-muted">
                  {qualifications.eyebrow}
                </span>
              </div>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.65rem]">
                {qualifications.heading}
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-charcoal/75">
                {qualifications.intro}
              </p>
              <div className="gold-rule mt-8 w-20 opacity-70" aria-hidden="true" />
            </div>
          </motion.div>

          {/* Right Elegant Timeline */}
          <div className="lg:col-span-7">
            <ol className="relative border-l border-gold/40 pl-7 sm:pl-9">
              {qualifications.items.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                return (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.25) }}
                    className="relative border-b border-soft-grey pb-7 pt-1 last:border-b-0 last:pb-0 [&:not(:first-child)]:pt-6"
                  >
                    <span
                      className="absolute -left-[36px] top-2 flex h-4 w-4 items-center justify-center rounded-full border border-gold bg-white sm:-left-[44px]"
                      aria-hidden="true"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-navy" />
                    </span>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-gold-muted">
                          {String(idx + 1).padStart(2, "0")} · {item.label}
                        </p>
                        <p className="mt-1.5 font-serif text-2xl font-medium text-navy">
                          {item.value}
                        </p>
                      </div>
                      <span
                        className="mt-1 hidden h-9 w-9 shrink-0 items-center justify-center border border-soft-grey bg-ivory text-navy/70 sm:flex"
                        aria-hidden="true"
                      >
                        <Icon size={17} strokeWidth={1.5} />
                      </span>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
