import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send
} from "lucide-react";
import { advocateData } from "../data/advocateData";

export default function Contact({ selectedPracticeArea }) {
  const { advocate, contact, practiceAreas } = advocateData;

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    practiceArea: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    if (selectedPracticeArea) {
      setForm((prev) => ({ ...prev, practiceArea: selectedPracticeArea }));
      setSubmitted(null);
    }
  }, [selectedPracticeArea]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const cleanValue = name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setForm((prev) => ({ ...prev, [name]: cleanValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (submitted) setSubmitted(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      nextErrors.phone = "Please enter a valid 10-digit Indian mobile number.";
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.practiceArea) {
      nextErrors.practiceArea = "Please select a practice area.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please share a brief summary (at least 10 characters).";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const formattedMessage = [
      "Hello, I would like to request a legal consultation (Demo Portfolio Enquiry).",
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Practice Area: ${form.practiceArea}`,
      `Summary: ${form.message.trim()}`
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitted({
      whatsappUrl: `https://wa.me/${contact.whatsappDigits}?text=${encodeURIComponent(formattedMessage)}`,
      mailtoUrl: `${contact.emailHref}?subject=${encodeURIComponent(
        `Demo Consultation Enquiry — ${form.practiceArea}`
      )}&body=${encodeURIComponent(formattedMessage)}`
    });
  };

  const defaultWaUrl = `https://wa.me/${contact.whatsappDigits}?text=${encodeURIComponent(
    contact.whatsappMessage
  )}`;

  return (
    <section
      id="contact"
      className="border-t border-soft-grey bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.22em] uppercase text-gold-muted">
                Get in Touch · Demo Contact Details
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.65rem]">
              Schedule a Confidential Consultation.
            </h2>
          </div>
          <p className="max-w-md border-l border-gold/65 pl-4 text-xs leading-relaxed text-charcoal/70">
            Demonstration contact details are shown below for showcase safety. Replace phone, email, WhatsApp, and chamber address inside <span className="font-medium">advocateData.js</span> before live handover.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Contact Info + Map */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="border border-gold/30 bg-navy p-7 text-ivory sm:p-8">
              <p className="font-serif text-2xl font-semibold text-ivory">
                {advocate.fullName}
              </p>
              <p className="mt-1 text-xs font-medium tracking-[0.16em] uppercase text-gold">
                {advocate.designation} · Demo Profile
              </p>

              <dl className="mt-7 space-y-5 border-t border-ivory/15 pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin size={17} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.15em] uppercase text-gold/80">
                      Office Address (Demo)
                    </dt>
                    <dd className="mt-1 leading-relaxed text-ivory/80">
                      {contact.officeAddress}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone size={17} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.15em] uppercase text-gold/80">
                      Phone (Demo)
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={contact.phoneHref}
                        className="font-serif text-xl text-ivory transition-colors hover:text-gold"
                      >
                        {contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail size={17} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[11px] font-medium tracking-[0.15em] uppercase text-gold/80">
                      Email (Demo)
                    </dt>
                    <dd className="mt-1 break-all">
                      <a
                        href={contact.emailHref}
                        className="text-ivory/90 transition-colors hover:text-gold"
                      >
                        {contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock size={17} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.15em] uppercase text-gold/80">
                      Chamber Hours
                    </dt>
                    <dd className="mt-1 text-ivory/80">{contact.officeHours}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 border border-[#22c55e] bg-[#16a34a] px-4 text-xs font-semibold tracking-[0.12em] uppercase text-white transition-colors hover:bg-[#15803d]"
                >
                  <MessageCircle size={15} strokeWidth={1.9} aria-hidden="true" />
                  WhatsApp Demo
                </a>
                <a
                  href={contact.phoneHref}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 border border-gold/60 px-4 text-xs font-semibold tracking-[0.12em] uppercase text-gold transition-colors hover:bg-gold hover:text-navy"
                >
                  <Phone size={14} strokeWidth={1.9} aria-hidden="true" />
                  Call Demo
                </a>
              </div>
            </div>

            {/* Map Embed */}
            <div className="overflow-hidden border border-soft-grey bg-ivory">
              <iframe
                title="Chamber area map — Murtijapur, District Akola, Maharashtra"
                src={contact.mapEmbedUrl}
                className="block h-[220px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex items-center justify-between gap-3 border-t border-soft-grey px-4 py-3 text-xs">
                <span className="text-charcoal/70">Murtijapur, Akola (Demo Pin)</span>
                <a
                  href={contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-navy hover:text-gold-muted"
                >
                  Google Maps
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Consultation Enquiry Form */}
          <motion.div
            id="consultation-form"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="scroll-mt-28 border border-soft-grey bg-ivory/60 p-7 sm:p-10 lg:col-span-7"
          >
            <h3 className="font-serif text-3xl font-semibold text-navy">
              Consultation Enquiry Form
            </h3>
            <p className="mt-2 text-sm text-charcoal/75">
              Share your basic contact details and matter category to prepare a structured consultation request via WhatsApp or Email.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold tracking-[0.08em] uppercase text-navy">
                    Full Name <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full border bg-white px-4 py-3 text-sm text-navy transition-colors focus:border-gold focus:outline-none ${
                      errors.fullName ? "border-red-600" : "border-soft-grey"
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold tracking-[0.08em] uppercase text-navy">
                    Mobile Number <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className={`w-full border bg-white px-4 py-3 text-sm text-navy transition-colors focus:border-gold focus:outline-none ${
                      errors.phone ? "border-red-600" : "border-soft-grey"
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-semibold tracking-[0.08em] uppercase text-navy">
                    Email <span className="font-normal text-charcoal/55">(Optional)</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full border bg-white px-4 py-3 text-sm text-navy transition-colors focus:border-gold focus:outline-none ${
                      errors.email ? "border-red-600" : "border-soft-grey"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="practiceArea" className="mb-1.5 block text-xs font-semibold tracking-[0.08em] uppercase text-navy">
                    Practice Area <span className="text-red-700">*</span>
                  </label>
                  <select
                    id="practiceArea"
                    name="practiceArea"
                    value={form.practiceArea}
                    onChange={handleChange}
                    className={`w-full border bg-white px-4 py-3 text-sm text-navy transition-colors focus:border-gold focus:outline-none ${
                      errors.practiceArea ? "border-red-600" : "border-soft-grey"
                    }`}
                  >
                    <option value="">Select legal domain</option>
                    {practiceAreas.items.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                  {errors.practiceArea && (
                    <p className="mt-1 text-xs text-red-700">{errors.practiceArea}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-semibold tracking-[0.08em] uppercase text-navy">
                  Brief Summary of Matter <span className="text-red-700">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Avoid sharing confidential documents here; provide a brief overview of your enquiry..."
                  className={`w-full border bg-white px-4 py-3 text-sm text-navy transition-colors focus:border-gold focus:outline-none ${
                    errors.message ? "border-red-600" : "border-soft-grey"
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-700">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-navy bg-navy px-7 text-xs font-semibold tracking-[0.15em] uppercase text-ivory transition-colors duration-250 hover:border-gold hover:bg-gold hover:text-navy sm:w-auto"
              >
                <Send size={15} strokeWidth={1.8} aria-hidden="true" />
                Prepare Consultation Request
              </button>

              {submitted && (
                <div
                  role="status"
                  className="border border-gold/60 bg-white p-5 text-sm text-navy"
                >
                  <p className="font-semibold">
                    Enquiry details validated and ready to send (Demo Mode).
                  </p>
                  <p className="mt-1 text-xs text-charcoal/75">
                    No server database is attached to this showcase build. Send the prepared summary to the demo contact via WhatsApp or Email:
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={submitted.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#16a34a] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#15803d]"
                    >
                      <MessageCircle size={14} aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={submitted.mailtoUrl}
                      className="inline-flex items-center gap-2 border border-navy px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-navy hover:bg-navy hover:text-ivory"
                    >
                      <Mail size={14} aria-hidden="true" />
                      Open Email App
                    </a>
                  </div>
                </div>
              )}

              <p className="text-[11.5px] leading-relaxed text-charcoal/60">
                Note: This demonstration form validates inputs in your browser and prepares a direct WhatsApp/Email message to clearly fictional demo contact details.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
