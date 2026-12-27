import React, { useState, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import { Scale } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Qualifications from "./components/Qualifications";
import PracticeAreas from "./components/PracticeAreas";
import Training from "./components/Training";
import Associations from "./components/Associations";
import Certificate from "./components/Certificate";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import DisclaimerModal from "./components/DisclaimerModal";
import Footer from "./components/Footer";
import { advocateData } from "./data/advocateData";

const STORAGE_KEY = "adv_patil_disclaimer_accepted";

export default function App() {
  const [agreed, setAgreed] = useState(() => {
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [declined, setDeclined] = useState(false);
  const [viewingDisclaimer, setViewingDisclaimer] = useState(false);

  const handleAgree = useCallback(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // sessionStorage unavailable; still allow session access
    }
    setDeclined(false);
    setAgreed(true);
  }, []);

  const handleExit = useCallback(() => {
    setDeclined(true);
  }, []);

  const handleReturnToDisclaimer = useCallback(() => {
    setDeclined(false);
  }, []);

  const { disclaimer, advocate } = advocateData;

  return (
    <MotionConfig reducedMotion="user">
      {/* Polite Exit Screen — prevents access when visitor selects Exit */}
      {declined ? (
        <main className="flex min-h-screen items-center justify-center bg-navy px-6 py-16 text-ivory">
          <div className="w-full max-w-lg border border-gold/40 bg-midnight p-8 text-center sm:p-12">
            <span
              className="mx-auto mb-5 flex h-12 w-12 items-center justify-center border border-gold/50 text-gold"
              aria-hidden="true"
            >
              <Scale size={20} strokeWidth={1.5} />
            </span>
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-gold">
              {advocate.fullName}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-ivory">
              {disclaimer.exitTitle}
            </h1>
            <div className="gold-rule mx-auto my-6 w-16 opacity-60" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-ivory/78">
              {disclaimer.exitMessage}
            </p>
            <button
              type="button"
              onClick={handleReturnToDisclaimer}
              className="mt-8 inline-flex min-h-[44px] items-center justify-center border border-gold/60 px-6 text-xs font-medium tracking-[0.14em] uppercase text-gold transition-colors hover:bg-gold hover:text-navy"
            >
              Review Disclaimer
            </button>
          </div>
        </main>
      ) : (
        <>
          <div className={agreed ? "" : "pointer-events-none select-none blur-[2px]"} aria-hidden={!agreed}>
            <Navbar />
            <main>
              <Hero />
              <About />
              <Qualifications />
              <PracticeAreas />
              <Training />
              <Associations />
              <Certificate />
              <Gallery />
              <Contact />
            </main>
            <Footer onOpenDisclaimer={() => setViewingDisclaimer(true)} />
          </div>

          {/* Mandatory First-Visit Gate */}
          <DisclaimerModal
            isOpen={!agreed}
            viewOnly={false}
            onAgree={handleAgree}
            onExit={handleExit}
          />

          {/* Footer Disclaimer Reader Modal */}
          <DisclaimerModal
            isOpen={agreed && viewingDisclaimer}
            viewOnly={true}
            onCloseView={() => setViewingDisclaimer(false)}
          />
        </>
      )}
    </MotionConfig>
  );
}
