import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { advocateData } from "../data/advocateData";

export default function Hero() {
  const { advocate } = advocateData;

  const scrollTo = (e, id) => {
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[820px] lg:pt-24 lg:pb-16"
    >
      {/* Subtle architectural courthouse background blended smoothly behind Deep Navy scrim */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <picture>
          <source srcSet={advocate.images.heroBg.webp} type="image/webp" />
          <img
            src={advocate.images.heroBg.fallback}
            alt=""
            className="h-full w-full object-cover object-center opacity-[0.22]"
          />
        </picture>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(16,29,50,0.95) 0%, rgba(16,29,50,0.88) 54%, rgba(23,41,65,0.78) 100%)"
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gold/30" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-4 flex items-center gap-4"
          >
            <span className="h-[1px] w-10 bg-gold" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.24em] uppercase text-gold sm:text-xs">
              {advocate.label}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06 }}
            className="font-serif text-[2.55rem] font-semibold leading-[1.06] tracking-[-0.015em] text-ivory sm:text-[3.4rem] lg:text-[4.15rem]"
          >
            {advocate.fullName}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="mt-3.5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5"
          >
            <span className="font-serif text-xl italic text-gold sm:text-2xl">
              {advocate.designation}
            </span>
            <span className="hidden h-4 w-[1px] bg-ivory/25 sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-sm text-ivory/80">
              <MapPin size={15} className="text-gold/85" strokeWidth={1.6} aria-hidden="true" />
              {advocate.locationShort}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 font-serif text-2xl font-medium leading-snug text-ivory/95 sm:text-[1.75rem]"
          >
            {advocate.heroHeadline}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="gold-rule-subtle my-6 w-full max-w-md origin-left"
            aria-hidden="true"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-xl text-[15.5px] leading-relaxed text-ivory/80 sm:text-base"
          >
            {advocate.heroIntroduction}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href="#consultation-form"
              onClick={(e) => scrollTo(e, "consultation-form")}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-gold bg-gold px-6 text-xs font-semibold tracking-[0.15em] uppercase text-navy transition-colors duration-250 hover:bg-transparent hover:text-gold"
            >
              Book a Consultation
              <ArrowRight size={15} strokeWidth={1.9} aria-hidden="true" />
            </a>
            <a
              href="#practice-areas"
              onClick={(e) => scrollTo(e, "practice-areas")}
              className="inline-flex min-h-[48px] items-center justify-center border border-ivory/35 px-6 text-xs font-semibold tracking-[0.15em] uppercase text-ivory transition-colors duration-250 hover:border-gold hover:text-gold"
            >
              Explore Practice Areas
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-7 text-[11px] tracking-[0.16em] uppercase text-ivory/55"
          >
            {advocate.tagline}
          </motion.p>
        </div>

        {/* Right Retouched Studio Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[380px] pt-4 pr-4 pb-5 pl-0">
            <div
              className="pointer-events-none absolute right-0 top-0 bottom-8 left-7 border border-gold/50"
              aria-hidden="true"
            />
            <figure className="relative z-10 overflow-hidden border border-ivory/15 bg-midnight shadow-[0_26px_60px_-20px_rgba(0,0,0,0.62)]">
              <picture>
                <source srcSet={advocate.images.hero.webp} type="image/webp" />
                <img
                  src={advocate.images.hero.fallback}
                  alt={advocate.images.hero.alt}
                  width="864"
                  height="1152"
                  fetchPriority="high"
                  className="block aspect-[3/4] w-full object-cover object-top"
                />
              </picture>
              <figcaption className="border-t border-gold/30 bg-midnight px-5 py-3.5">
                <span className="block font-serif text-lg font-medium tracking-[0.02em] text-ivory">
                  {advocate.professionalName}
                </span>
                <span className="block text-[11px] tracking-[0.16em] uppercase text-gold/90">
                  {advocate.designation}
                </span>
              </figcaption>
            </figure>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
