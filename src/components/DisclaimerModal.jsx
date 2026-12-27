import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Scale, X } from "lucide-react";
import { advocateData } from "../data/advocateData";

export default function DisclaimerModal({
  isOpen,
  viewOnly = false,
  onAgree,
  onExit,
  onCloseView
}) {
  const { disclaimer, advocate } = advocateData;
  const agreeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus primary action for keyboard accessibility
    const timer = setTimeout(() => agreeRef.current?.focus(), 60);

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && viewOnly && onCloseView) {
        onCloseView();
      }
      // Strictly prevent Escape dismissal on mandatory first-visit gate
      if (e.key === "Escape" && !viewOnly) {
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, viewOnly, onCloseView]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091220]/92 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="disclaimer-modal-title"
          aria-describedby="disclaimer-modal-body"
          // Do NOT dismiss on backdrop click for mandatory first-visit gate
          onClick={viewOnly ? onCloseView : undefined}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl border border-gold/45 bg-navy p-7 text-ivory shadow-[0_32px_70px_-24px_rgba(0,0,0,0.75)] sm:p-10"
          >
            {viewOnly && (
              <button
                type="button"
                onClick={onCloseView}
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/75 transition-colors hover:border-gold hover:text-gold"
                aria-label="Close disclaimer"
              >
                <X size={18} strokeWidth={1.6} />
              </button>
            )}

            <div className="mb-5 flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center border border-gold/55 text-gold"
                aria-hidden="true"
              >
                <Scale size={18} strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-gold">
                  {advocate.fullName}
                </p>
                <h2
                  id="disclaimer-modal-title"
                  className="font-serif text-2xl font-semibold tracking-[0.06em] text-ivory sm:text-[1.75rem]"
                >
                  {disclaimer.title}
                </h2>
              </div>
            </div>

            <div className="gold-rule mb-6 opacity-45" aria-hidden="true" />

            <div
              id="disclaimer-modal-body"
              className="max-h-[48vh] space-y-3.5 overflow-y-auto pr-1 text-[13.5px] leading-[1.75] text-ivory/82 sm:text-[14.5px]"
            >
              {disclaimer.paragraphs.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-ivory/15 pt-6 sm:flex-row sm:items-center sm:justify-end">
              {viewOnly ? (
                <button
                  ref={agreeRef}
                  type="button"
                  onClick={onCloseView}
                  className="inline-flex min-h-[46px] items-center justify-center border border-gold bg-gold px-7 text-xs font-semibold tracking-[0.16em] uppercase text-navy transition-colors hover:bg-transparent hover:text-gold"
                >
                  Close
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={onExit}
                    className="inline-flex min-h-[46px] items-center justify-center border border-ivory/30 px-7 text-xs font-semibold tracking-[0.16em] uppercase text-ivory/85 transition-colors hover:border-ivory hover:text-ivory"
                  >
                    {disclaimer.exitLabel}
                  </button>
                  <button
                    ref={agreeRef}
                    type="button"
                    onClick={onAgree}
                    className="inline-flex min-h-[46px] items-center justify-center border border-gold bg-gold px-8 text-xs font-semibold tracking-[0.16em] uppercase text-navy transition-colors hover:bg-transparent hover:text-gold"
                  >
                    {disclaimer.agreeLabel}
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
