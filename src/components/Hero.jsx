import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, MapPin } from "lucide-react";
import { advocateData } from "../data/advocateData";

export default function Hero() {
  const { advocate } = advocateData;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center bg-navy pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[820px] lg:pt-24 lg:pb-16"
    >
      {/* Subtle architectural linework background (no flashy gradients) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute right-0 top-0 h-full w-full bg-midnight/35 lg:w-[42%]" />
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gold/25" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 flex items-center gap-4"
          >
            <span className="h-[1px] w-10 bg-gold" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.26em] uppercase text-gold">
              {advocate.label}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="font-serif text-[2.65rem] font-semibold leading-[1.06] tracking-[-0.015em] text-ivory sm:text-[3.5rem] lg:text-[4.25rem]"
          >
            {advocate.fullName}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-5"
          >
            <span className="font-serif text-xl italic text-gold sm:text-2xl">
              {advocate.designation}
            </span>
            <span className="hidden h-4 w-[1px] bg-ivory/25 sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-sm text-ivory/75">
              <MapPin size={15} className="text-gold/80" strokeWidth={1.6} aria-hidden="true" />
              {advocate.locationShort}
            </span>
          </motion.div>

          {/* Animated gold hairline rule */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="gold-rule-subtle my-7 w-full max-w-md origin-left"
            aria-hidden="true"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="max-w-xl text-base leading-relaxed text-ivory/80 sm:text-[1.05rem]"
          >
            {advocate.heroIntroduction}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href="#about"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-gold bg-gold px-5 text-[11.5px] font-semibold tracking-[0.11em] uppercase text-navy transition-colors duration-250 hover:bg-transparent hover:text-gold sm:px-7 sm:text-xs sm:tracking-[0.16em]"
            >
              Explore Professional Profile
              <ArrowDownRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center border border-ivory/35 px-5 text-[11.5px] font-semibold tracking-[0.11em] uppercase text-ivory transition-colors duration-250 hover:border-gold hover:text-gold sm:px-7 sm:text-xs sm:tracking-[0.16em]"
            >
              Contact Information
            </a>
          </motion.div>
        </div>

        {/* Right Authentic Photograph Frame */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[380px] pt-4 pr-4 pb-5 pl-0">
            {/* Subtle architectural champagne-gold offset frame */}
            <div
              className="pointer-events-none absolute right-0 top-0 bottom-8 left-7 border border-gold/45"
              aria-hidden="true"
            />
            <figure className="relative z-10 overflow-hidden border border-ivory/15 bg-midnight shadow-[0_24px_56px_-22px_rgba(0,0,0,0.55)]">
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
