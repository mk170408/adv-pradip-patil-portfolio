import React from "react";
import { motion } from "framer-motion";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { advocateData } from "../data/advocateData";

export default function Contact() {
  const { advocate, contact } = advocateData;

  return (
    <section
      id="contact"
      className="border-t border-soft-grey bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 overflow-hidden border border-soft-grey shadow-[0_20px_50px_-30px_rgba(16,29,50,0.22)] lg:grid-cols-12">
          {/* Left Deep Navy Identity Panel */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between bg-navy p-8 text-ivory sm:p-12 lg:col-span-5"
          >
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.22em] uppercase text-gold">
                  Correspondence
                </span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                Contact Information
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-ivory/75">
                Factual contact details are provided below for formal correspondence and general inquiries.
              </p>
            </div>

            <div className="mt-10 border-t border-gold/30 pt-6">
              <p className="font-serif text-2xl font-medium text-ivory">
                {advocate.fullName}
              </p>
              <p className="mt-1 text-xs font-medium tracking-[0.16em] uppercase text-gold">
                {advocate.designation}
              </p>
              <p className="mt-3 text-sm text-ivory/80">{contact.location}</p>
            </div>
          </motion.div>

          {/* Right Neutral Ivory Details Panel */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="bg-white p-8 sm:p-12 lg:col-span-7"
          >
            <dl className="divide-y divide-soft-grey">
              {/* Phone */}
              <div className="flex items-start gap-4 pb-6">
                <span
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-soft-grey bg-ivory text-navy"
                  aria-hidden="true"
                >
                  <Phone size={18} strokeWidth={1.5} />
                </span>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.18em] uppercase text-gold-muted">
                    Phone
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={contact.phoneHref}
                      className="font-serif text-2xl font-medium text-navy transition-colors hover:text-gold-muted"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 py-6">
                <span
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-soft-grey bg-ivory text-navy"
                  aria-hidden="true"
                >
                  <Mail size={18} strokeWidth={1.5} />
                </span>
                <div className="min-w-0">
                  <dt className="text-[11px] font-medium tracking-[0.18em] uppercase text-gold-muted">
                    Email
                  </dt>
                  <dd className="mt-1 break-all">
                    <a
                      href={contact.emailHref}
                      className="font-serif text-xl font-medium text-navy transition-colors hover:text-gold-muted sm:text-2xl"
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>
              </div>

              {/* Location & Office Address */}
              <div className="flex items-start gap-4 py-6">
                <span
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-soft-grey bg-ivory text-navy"
                  aria-hidden="true"
                >
                  <MapPin size={18} strokeWidth={1.5} />
                </span>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.18em] uppercase text-gold-muted">
                    Location &amp; Office Address
                  </dt>
                  <dd className="mt-1 text-[15px] font-medium text-navy">
                    {contact.location}
                  </dd>
                  <dd className="mt-1 text-sm text-charcoal/70">
                    Office Address: {contact.officeAddress}
                  </dd>
                  {contact.googleMapsUrl && (
                    <dd className="mt-2.5">
                      <a
                        href={contact.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.1em] uppercase text-navy underline decoration-gold/70 underline-offset-4 transition-colors hover:text-gold-muted"
                      >
                        View on Google Maps
                        <ExternalLink size={13} strokeWidth={1.6} aria-hidden="true" />
                      </a>
                    </dd>
                  )}
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4 pt-6">
                <span
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-soft-grey bg-ivory text-navy"
                  aria-hidden="true"
                >
                  <Clock size={18} strokeWidth={1.5} />
                </span>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.18em] uppercase text-gold-muted">
                    Office Working Hours
                  </dt>
                  <dd className="mt-1 text-sm text-charcoal/75">
                    {contact.officeHours}
                  </dd>
                </div>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
