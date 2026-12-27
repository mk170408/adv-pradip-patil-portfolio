import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Compass, FileSignature, Landmark } from "lucide-react";
import { advocateData } from "../data/advocateData";

const ICONS = {
  compass: Compass,
  bookOpen: BookOpen,
  fileSignature: FileSignature,
  landmark: Landmark
};

export default function Expertise() {
  const { expertise } = advocateData;

  return (
    <section
      id="expertise"
      className="bg-navy py-20 text-ivory sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] uppercase text-gold">
                {expertise.eyebrow}
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-[2.65rem]">
              {expertise.heading}
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-ivory/75 lg:col-span-5">
            {expertise.intro}
          </p>
        </div>

        {/* 4 Core Expertise Pillars */}
        <div className="grid grid-cols-1 gap-px border border-ivory/15 bg-ivory/15 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.pillars.map((pillar, idx) => {
            const Icon = ICONS[pillar.icon] || Compass;
            return (
              <motion.article
                key={pillar.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.2) }}
                className="flex h-full flex-col bg-midnight/75 p-7 transition-colors duration-300 hover:bg-midnight"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span
                    className="flex h-10 w-10 items-center justify-center border border-gold/45 text-gold"
                    aria-hidden="true"
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                  <span className="font-serif text-2xl font-medium text-gold/45">
                    {pillar.step}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-ivory">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Horizontal 4-Step Matter Workflow */}
        <div className="mt-14 border border-gold/25 bg-midnight/45 p-7 sm:p-9">
          <p className="mb-6 text-[11px] font-medium tracking-[0.22em] uppercase text-gold">
            {expertise.workflowLabel}
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {expertise.workflowSteps.map((step, i) => (
              <div key={step.title} className="relative pl-5 sm:border-l sm:border-gold/35 sm:pl-5">
                <span className="font-serif text-xs tracking-[0.14em] text-gold">
                  Stage 0{i + 1}
                </span>
                <h4 className="mt-1 font-serif text-xl font-medium text-ivory">
                  {step.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-ivory/75">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
