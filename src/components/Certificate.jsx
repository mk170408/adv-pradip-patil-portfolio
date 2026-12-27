import React from "react";
import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { advocateData } from "../data/advocateData";

export default function Certificate() {
  const { sectionVisibility, certificate } = advocateData;

  // Optional module — remains OFF until manually enabled in advocateData.js
  if (!sectionVisibility.showCertificateSection) {
    return null;
  }

  return (
    <section
      id="certificate"
      className="border-t border-soft-grey bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.22em] uppercase text-gold-muted">
              {certificate.eyebrow}
            </span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl lg:text-[2.65rem]">
            {certificate.heading}
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 gap-10 border border-soft-grey bg-white p-8 sm:p-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-charcoal">
              {certificate.acknowledgementText}
            </p>

            <dl className="mt-7 grid grid-cols-1 gap-5 border-t border-soft-grey pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-gold-muted">
                  Organisation
                </dt>
                <dd className="mt-1 font-serif text-xl font-medium text-navy">
                  {certificate.organisation}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-gold-muted">
                  Date
                </dt>
                <dd className="mt-1 text-sm text-charcoal/85">{certificate.date}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-gold-muted">
                  Record Description (Organisation Achievement)
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-charcoal/85">
                  {certificate.recordDescription}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-gold-muted">
                  Location
                </dt>
                <dd className="mt-1 text-sm text-charcoal/85">{certificate.location}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-gold-muted">
                  Signed By
                </dt>
                <dd className="mt-1 text-sm text-charcoal/85">{certificate.signatory}</dd>
              </div>
            </dl>

            <p className="mt-6 border-l-2 border-gold/60 pl-4 text-xs leading-relaxed text-charcoal/70">
              {certificate.accuracyNote}
            </p>
          </div>

          <div className="lg:col-span-5">
            {certificate.imageUrl ? (
              <div className="overflow-hidden border border-soft-grey bg-ivory p-2">
                <img
                  src={certificate.imageUrl}
                  alt={certificate.imageAlt}
                  loading="lazy"
                  className="block h-auto w-full object-contain"
                />
              </div>
            ) : (
              <div className="flex aspect-[4/3] flex-col items-center justify-center border border-dashed border-gold/55 bg-ivory p-6 text-center">
                <Award size={28} className="text-gold-muted" strokeWidth={1.4} aria-hidden="true" />
                <p className="mt-3 font-serif text-lg text-navy">
                  Original Certificate Image
                </p>
                <p className="mt-1 max-w-xs text-xs text-charcoal/65">
                  Upload and link the original certificate inside src/data/advocateData.js to display it here.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
