import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  FileText,
  Scale,
  Shield,
  ShieldCheck,
  Users
} from "lucide-react";
import { advocateData } from "../data/advocateData";

const ICON_MAP = {
  scale: Scale,
  shield: Shield,
  users: Users,
  building: Building2,
  shieldCheck: ShieldCheck,
  briefcase: Briefcase,
  fileText: FileText
};

export default function PracticeAreas({ onSelectPracticeArea }) {
  const { practiceAreas } = advocateData;
  const [expandedId, setExpandedId] = useState(null);

  const handleEnquire = (title) => {
    if (onSelectPracticeArea) onSelectPracticeArea(title);
    const el = document.getElementById("consultation-form");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="practice-areas"
      className="border-t border-soft-grey bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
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
          <p className="max-w-md text-[14.5px] leading-relaxed text-charcoal/75">
            {practiceAreas.intro}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.items.map((area, idx) => {
            const Icon = ICON_MAP[area.icon] || Scale;
            const isExpanded = expandedId === area.id;
            const isWideLast = idx === practiceAreas.items.length - 1 && practiceAreas.items.length % 3 === 1;

            return (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.24) }}
                className={`group flex h-full flex-col border border-soft-grey bg-ivory/45 p-7 transition-all duration-300 hover:border-gold/70 hover:bg-ivory hover:shadow-[0_18px_40px_-26px_rgba(16,29,50,0.2)] sm:p-8 ${
                  isWideLast ? "md:col-span-2 lg:col-span-3 lg:flex-row lg:items-start lg:justify-between lg:gap-12" : ""
                }`}
              >
                <div className={isWideLast ? "lg:max-w-lg" : ""}>
                  <div className="mb-6 flex items-center justify-between">
                    <span
                      className="flex h-11 w-11 items-center justify-center border border-soft-grey bg-white text-navy transition-colors duration-300 group-hover:border-gold group-hover:text-gold-muted"
                      aria-hidden="true"
                    >
                      <Icon size={20} strokeWidth={1.45} />
                    </span>
                    <span className="font-serif text-sm tracking-[0.12em] text-gold-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="font-serif text-[1.55rem] font-semibold leading-snug text-navy">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                    {area.summary}
                  </p>
                </div>

                <div className={isWideLast ? "mt-6 flex-1 lg:mt-0" : "mt-5 flex-1"}>
                  <ul
                    className={`space-y-2 border-t border-soft-grey pt-4 text-[13px] text-charcoal/80 ${
                      isWideLast ? "sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-2.5 sm:space-y-0 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-2" : ""
                    }`}
                  >
                    {(isWideLast || isExpanded ? area.details : area.details.slice(0, 3)).map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check size={14} strokeWidth={2} className="mt-0.5 shrink-0 text-gold-muted" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-6 flex items-center justify-between gap-4 border-t border-soft-grey pt-4 ${
                    isWideLast ? "lg:mt-0 lg:self-center lg:border-t-0 lg:pt-0 lg:shrink-0 lg:flex-col lg:items-end" : ""
                  }`}
                >
                  {!isWideLast && area.details.length > 3 ? (
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : area.id)}
                      className="text-xs font-medium tracking-[0.08em] uppercase text-charcoal/65 transition-colors hover:text-navy"
                    >
                      {isExpanded ? "Show less" : "View scope"}
                    </button>
                  ) : (
                    <span className="text-[11px] uppercase tracking-[0.12em] text-gold-muted">
                      Advisory &amp; Drafting
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleEnquire(area.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-navy transition-colors hover:text-gold-muted"
                  >
                    Enquire
                    <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
