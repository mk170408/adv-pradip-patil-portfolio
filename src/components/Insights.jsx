import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock, X } from "lucide-react";
import { advocateData } from "../data/advocateData";

export default function Insights() {
  const { insights } = advocateData;
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    if (activeArticle) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeArticle]);

  return (
    <section
      id="insights"
      className="border-t border-soft-grey bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] uppercase text-gold-muted">
                {insights.eyebrow}
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.65rem]">
              {insights.heading}
            </h2>
          </div>
          <p className="max-w-md border-l border-gold/60 pl-4 text-xs leading-relaxed text-charcoal/70 sm:text-[13px]">
            {insights.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {insights.articles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.2) }}
              className="group flex h-full flex-col overflow-hidden border border-soft-grey bg-ivory/40 transition-all duration-300 hover:border-gold/70 hover:bg-ivory hover:shadow-[0_18px_40px_-26px_rgba(16,29,50,0.22)]"
            >
              <div className="aspect-[3/2] overflow-hidden bg-midnight">
                <picture>
                  <source srcSet={article.image.webp} type="image/webp" />
                  <img
                    src={article.image.fallback}
                    alt={article.image.alt}
                    width="960"
                    height="640"
                                        decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                  />
                </picture>
              </div>

              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium tracking-[0.14em] uppercase">
                  <span className="text-gold-muted">{article.category}</span>
                  <span className="inline-flex items-center gap-1 text-charcoal/60">
                    <Clock size={12} aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold leading-snug text-navy transition-colors group-hover:text-midnight">
                  {article.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/80">
                  {article.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-soft-grey pt-4">
                  <span className="text-xs text-charcoal/55">{article.date}</span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.1em] uppercase text-navy transition-colors hover:text-gold-muted"
                  >
                    Read Article
                    <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Clean Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-gold/40 bg-ivory text-charcoal shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center border border-ivory/40 bg-navy/85 text-ivory transition-colors hover:border-gold hover:text-gold"
                aria-label="Close article"
              >
                <X size={18} strokeWidth={1.6} />
              </button>

              <div className="aspect-[16/9] overflow-hidden bg-midnight">
                <img
                  src={activeArticle.image.fallback}
                  alt={activeArticle.image.alt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.16em] uppercase text-gold-muted">
                  <span>{activeArticle.category}</span>
                  <span>·</span>
                  <span>{activeArticle.date}</span>
                  <span>·</span>
                  <span>{activeArticle.readTime}</span>
                </div>

                <h3
                  id="article-modal-title"
                  className="mt-3 font-serif text-3xl font-semibold leading-tight text-navy"
                >
                  {activeArticle.title}
                </h3>

                <div className="gold-rule my-5 w-16 opacity-70" aria-hidden="true" />

                <div className="space-y-4 text-[15px] leading-[1.8] text-charcoal/85">
                  {activeArticle.body.map((para, i) => (
                    <p
                      key={i}
                      className={
                        para.startsWith("Demo Note:")
                          ? "border-l-2 border-gold/70 bg-white px-4 py-3 text-xs italic text-charcoal/70"
                          : ""
                      }
                    >
                      {para}
                    </p>
                  ))}
                </div>

                <div className="mt-8 flex justify-end border-t border-soft-grey pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(null)}
                    className="inline-flex min-h-[42px] items-center border border-navy bg-navy px-6 text-xs font-semibold tracking-[0.14em] uppercase text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-navy"
                  >
                    Close Article
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
