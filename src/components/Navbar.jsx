import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { advocateData } from "../data/advocateData";

export default function Navbar() {
  const { advocate, sectionVisibility } = advocateData;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "qualifications", label: "Qualifications" },
    { id: "practice-areas", label: "Practice Areas" },
    ...(sectionVisibility.showTrainingSection
      ? [{ id: "training", label: "Professional Development" }]
      : []),
    { id: "contact", label: "Contact" }
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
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
  }, [sectionVisibility.showTrainingSection]);

  const handleLinkClick = (e, id) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      // Delay briefly so the mobile drawer collapse does not cancel scrolling
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `#${id}`);
      }, menuOpen ? 120 : 0);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-navy/95 backdrop-blur-md border-b border-gold/25 py-3.5"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12"
        aria-label="Primary navigation"
      >
        {/* Brand Wordmark */}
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
          <span className="font-serif text-lg sm:text-xl font-semibold tracking-[0.14em] text-ivory">
            {advocate.wordmark}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`relative py-1 text-[13px] font-medium tracking-[0.06em] uppercase transition-colors duration-200 ${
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
              {navItems.map((item) => {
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
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
