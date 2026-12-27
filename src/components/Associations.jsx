import React from "react";
import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import { advocateData } from "../data/advocateData";

export default function Associations() {
  const { associations } = advocateData;

  return (
    <section
      id="associations"
      className="border-t border-soft-grey bg-midnight py-20 text-ivory sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.22em] uppercase text-gold">
              {associations.eyebrow}
            </span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-ivory sm:text-4xl lg:text-[2.65rem]">
            {associations.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {associations.items.map((item) => (
            <motion.article
              key={item.organisation}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="border border-gold/30 bg-navy p-8 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="flex items-start gap-4 lg:col-span-5">
                  <span
                    className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center border border-gold/50 text-gold"
                    aria-hidden="true"
                  >
                    <Building2 size={20} strokeWidth={1.5} />
                  </span>
                  <div>
                    <span className="block text-[11px] font-medium tracking-[0.18em] uppercase text-gold/85">
                      Organisation
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-ivory sm:text-3xl">
                      {item.organisation}
                    </h3>
                  </div>
                </div>

                <dl className="grid grid-cols-1 gap-6 border-t border-ivory/15 pt-6 sm:grid-cols-2 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-gold/80">
                      Official Designation
                    </dt>
                    <dd className="mt-1.5 text-sm text-ivory/85">{item.designation}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-gold/80">
                      Period of Association
                    </dt>
                    <dd className="mt-1.5 text-sm text-ivory/85">{item.period}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[11px] font-medium tracking-[0.16em] uppercase text-gold/80">
                      Verified Professional Involvement
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ivory/75">
                      {item.involvement}
                    </dd>
                  </div>
                </dl>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
