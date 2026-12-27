import React from "react";
import { motion } from "framer-motion";
import {
  ClipboardCheck,
  HeartHandshake,
  LifeBuoy,
  Lock,
  MessageSquare,
  Scale
} from "lucide-react";
import { advocateData } from "../data/advocateData";

const ICONS = {
  scale: Scale,
  heartHandshake: HeartHandshake,
  messageSquare: MessageSquare,
  clipboardCheck: ClipboardCheck,
  lock: Lock,
  lifeBuoy: LifeBuoy
};

export default function WhyChooseUs() {
  const { whyChooseUs } = advocateData;

  return (
    <section
      id="why-choose-us"
      className="border-t border-soft-grey bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] uppercase text-gold-muted">
                {whyChooseUs.eyebrow}
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.65rem]">
              {whyChooseUs.heading}
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-charcoal/75">
            {whyChooseUs.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px border border-soft-grey bg-soft-grey md:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.items.map((item, idx) => {
            const Icon = ICONS[item.icon] || Scale;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.2) }}
                className="group bg-white p-8 transition-colors duration-300 hover:bg-ivory sm:p-9"
              >
                <span
                  className="mb-6 flex h-11 w-11 items-center justify-center border border-soft-grey bg-ivory text-navy transition-colors duration-300 group-hover:border-gold group-hover:text-gold-muted"
                  aria-hidden="true"
                >
                  <Icon size={19} strokeWidth={1.5} />
                </span>
                <h3 className="font-serif text-2xl font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
