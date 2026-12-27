import React from "react";
import { motion } from "framer-motion";
import { Scale, Shield, Users, Building2, FileText, Landmark } from "lucide-react";
import { advocateData } from "../data/advocateData";

const ICON_MAP = {
  scale: Scale,
  shield: Shield,
  users: Users,
  building: Building2,
  fileText: FileText,
  landmark: Landmark
};

export default function PracticeAreas() {
  const { practiceAreas } = advocateData;

  return (
    <section id="practice-areas" className="bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] uppercase text-gold-muted">
                {practiceAreas.eyebrow}
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.65rem]">
              {practiceAreas.heading}
            </h2>
          </div>
          <p className="max-w-md border-l border-gold/60 pl-4 text-xs leading-relaxed text-charcoal/70 sm:text-[13px]">
            {practiceAreas.note}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-px border border-soft-grey bg-soft-grey md:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.items.map((area, idx) => {
            const Icon = ICON_MAP[area.icon] || Scale;
            return (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
                className="group flex h-full flex-col bg-white p-8 transition-colors duration-300 hover:bg-ivory sm:p-9"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span
                    className="flex h-11 w-11 items-center justify-center border border-soft-grey text-navy transition-colors duration-300 group-hover:border-gold group-hover:text-gold-muted"
                    aria-hidden="true"
                  >
                    <Icon size={20} strokeWidth={1.4} />
                  </span>
                  <span className="font-serif text-sm tracking-[0.1em] text-gold-muted/80">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-navy">
                  {area.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                  {area.description}
                </p>

                <div
                  className="mt-auto pt-7"
                  aria-hidden="true"
                >
                  <span className="block h-[1px] w-10 bg-gold/45 transition-all duration-300 group-hover:w-20 group-hover:bg-gold" />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
