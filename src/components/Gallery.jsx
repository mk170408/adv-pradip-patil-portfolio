import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { advocateData } from "../data/advocateData";

export default function Gallery() {
  const { sectionVisibility, gallery } = advocateData;
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      window.addEventListener("keydown", onKey);
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  // Optional module — hidden until manually enabled with actual uploaded photos
  if (!sectionVisibility.showEventGallery || !gallery.images.length) {
    return null;
  }

  return (
    <section
      id="gallery"
      className="border-t border-soft-grey bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.22em] uppercase text-gold-muted">
              {gallery.eyebrow}
            </span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl lg:text-[2.65rem]">
            {gallery.heading}
          </h2>
          {gallery.intro && (
            <p className="mt-4 text-[15px] leading-relaxed text-charcoal/75">
              {gallery.intro}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.images.map((photo, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelected(photo)}
              className="group overflow-hidden border border-soft-grey bg-ivory p-2 text-left transition-colors hover:border-gold"
              aria-label={`View photograph: ${photo.alt}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="block h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Subtle Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photograph view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/92 p-6"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-6 top-6 inline-flex h-10 w-10 items-center justify-center border border-ivory/30 text-ivory transition-colors hover:border-gold hover:text-gold"
              aria-label="Close photograph view"
            >
              <X size={20} strokeWidth={1.6} />
            </button>
            <motion.img
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              src={selected.src}
              alt={selected.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full border border-gold/30 bg-midnight object-contain p-2"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
