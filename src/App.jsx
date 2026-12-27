import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import PracticeAreas from "./components/PracticeAreas";
import Expertise from "./components/Expertise";
import WhyChooseUs from "./components/WhyChooseUs";
import Insights from "./components/Insights";
import Testimonials from "./components/Testimonials";
import Associations from "./components/Associations";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { advocateData } from "./data/advocateData";

export default function App() {
  const [selectedPracticeArea, setSelectedPracticeArea] = useState("");
  const { contact } = advocateData;
  const waHref = `https://wa.me/${contact.whatsappDigits}?text=${encodeURIComponent(
    contact.whatsappMessage
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <PracticeAreas onSelectPracticeArea={setSelectedPracticeArea} />
        <Expertise />
        <WhyChooseUs />
        <Insights />
        <Testimonials />
        <Associations />
        <Contact selectedPracticeArea={selectedPracticeArea} />
      </main>
      <Footer />

      {/* Subtle Floating WhatsApp Demo Button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open WhatsApp demo consultation chat"
        className="fixed bottom-5 right-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#16a34a] text-white shadow-[0_12px_28px_-8px_rgba(22,163,74,0.65)] transition-transform duration-200 hover:scale-105 hover:bg-[#15803d]"
      >
        <MessageCircle size={24} strokeWidth={1.9} aria-hidden="true" />
      </a>
    </MotionConfig>
  );
}
