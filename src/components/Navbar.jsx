import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { advocateData } from "../data/advocateData";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "practice-areas", label: "Practice Areas" },
  { id: "expertise", label: "Expertise" },
  { id: "insights", label: "Legal Insights" },
  { id: "contact", label: "Contact" }
];

export default function Navbar() {
  const { advocate } = advocateData;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, id) => {
    const wasOpen = menuOpen;
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      setTimeout(
        () => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(null, "", `#${id}`);
        },
        wasOpen ? 120 : 0
      );
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-navy/95 backdrop-blur-md border-b border-gold/25 py-3.5"
          : "bg-navy/55 backdrop-blur-sm border-b border-ivory/10 py-4"
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12"
        aria-label="Primary navigation"
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "home")}
          className="group flex items-center gap-3 focus-visible:outline-gold"
        >
          <span
            className="flex h-8 w-8 items-center justify-center border border-gold/70 font-serif text-base font-semibold text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy"
            aria-hidden="true"
          >
            P
          </span>
          <span className="font-serif text-lg font-semibold tracking-[0.13em] text-ivory sm:text-xl">
            {advocate.wordmark}
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`relative py-1 text-[12.5px] font-medium tracking-[0.07em] uppercase transition-colors duration-200 ${
                      isActive ? "text-gold" : "text-ivory/80 hover:text-ivory"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-[1px] bg-gold"
                        transition={{ duration: 0.25 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#consultation-form"
            onClick={(e) => handleLinkClick(e, "consultation-form")}
            className="inline-flex min-h-[38px] items-center border border-gold/80 px-4 text-[11px] font-semibold tracking-[0.14em] uppercase text-gold transition-colors duration-250 hover:bg-gold hover:text-navy"
          >
            Consult
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold lg:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-gold/20 bg-navy lg:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col px-6 py-4 sm:px-8">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id} className="border-b border-ivory/10 last:border-b-0">
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      className={`block py-3.5 text-sm font-medium tracking-[0.08em] uppercase transition-colors ${
                        isActive ? "text-gold" : "text-ivory/85 hover:text-gold"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li className="pt-4">
                <a
                  href="#consultation-form"
                  onClick={(e) => handleLinkClick(e, "consultation-form")}
                  className="flex min-h-[46px] items-center justify-center border border-gold bg-gold text-xs font-semibold tracking-[0.15em] uppercase text-navy"
                >
                  Book a Consultation
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
