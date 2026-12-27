import React from "react";
import { Building2 } from "lucide-react";
import { advocateData } from "../data/advocateData";

export default function Associations() {
  const { associations } = advocateData;

  return (
    <section className="border-t border-ivory/10 bg-midnight py-14 text-ivory">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:px-8 lg:flex-row lg:items-center lg:px-12">
        <div className="flex items-start gap-4">
          <span
            className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center border border-gold/55 text-gold"
            aria-hidden="true"
          >
            <Building2 size={20} strokeWidth={1.5} />
          </span>
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-gold">
              {associations.eyebrow}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-ivory sm:text-3xl">
              {associations.heading}
            </h2>
          </div>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-ivory/75">
          {associations.description}
        </p>
      </div>
    </section>
  );
}
