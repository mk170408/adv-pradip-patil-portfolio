import React from "react";
import { advocateData } from "../data/advocateData";

export default function Footer() {
  const { advocate, contact, developer, copyrightYear } = advocateData;

  const links = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#practice-areas", label: "Practice Areas" },
    { href: "#expertise", label: "Expertise" },
    { href: "#insights", label: "Legal Insights" },
    { href: "#contact", label: "Contact" }
  ];

  return (
    <footer className="bg-navy text-ivory/80">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-serif text-2xl font-semibold tracking-[0.12em] text-ivory sm:text-[1.75rem]">
              {advocate.wordmark}
            </p>
            <p className="mt-1.5 text-xs font-medium tracking-[0.18em] uppercase text-gold">
              {advocate.designation}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/75">
              {contact.officeAddress}
            </p>
            <div className="mt-4 flex flex-col gap-1.5 text-sm">
              <a
                href={contact.phoneHref}
                className="w-fit text-ivory/85 transition-colors hover:text-gold"
              >
                Phone (Demo): {contact.phoneDisplay}
              </a>
              <a
                href={contact.emailHref}
                className="w-fit break-all text-ivory/85 transition-colors hover:text-gold"
              >
                Email (Demo): {contact.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:flex lg:flex-col lg:items-end">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-gold/85">
              Quick Links
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3 lg:justify-end">
              {links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ivory/80 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-sm text-xs leading-relaxed text-ivory/55 lg:text-right">
              Demonstration portfolio showcasing web design &amp; development. Replace demo contact info, sample articles, and fictional feedback entries with verified details before live practice use.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-7 text-xs text-ivory/65 sm:flex-row sm:items-center">
          <p>
            © {copyrightYear} {advocate.fullName}. All Rights Reserved.
          </p>

          <p className="text-ivory/65">
            {developer.label}{" "}
            <a
              href={developer.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-gold/45 pb-0.5 text-ivory/90 transition-colors hover:border-gold hover:text-gold"
            >
              {developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
