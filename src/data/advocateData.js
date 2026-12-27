/**
 * ============================================================================
 * CENTRAL DATA MANAGEMENT — ADV. PRADIP P. PATIL PORTFOLIO
 * ============================================================================
 * This file is the SINGLE SOURCE OF TRUTH for all website content.
 * Edit values below and save — every section updates automatically.
 *
 * IMPORTANT (BAR COUNCIL OF INDIA — RULE 36):
 * - Keep all text strictly factual, neutral, and informational.
 * - Do NOT add testimonials, client names, case counts, success rates,
 *   rankings, promotional phrases, or unverified claims of authority.
 * - Review the complete website with the advocate before publishing live.
 */

import heroPortraitWebp from "../assets/images/adv-pradip-patil-hero.webp";
import heroPortraitJpg from "../assets/images/adv-pradip-patil-hero.jpg";
import aboutPortraitWebp from "../assets/images/adv-pradip-patil-about.webp";
import aboutPortraitJpg from "../assets/images/adv-pradip-patil-about.jpg";

export const advocateData = {
  /* --------------------------------------------------------------------------
   * OPTIONAL SECTION VISIBILITY TOGGLES
   * Keep false until the advocate formally confirms the details/images.
   * ------------------------------------------------------------------------ */
  sectionVisibility: {
    showTrainingSection: false, // Section 5: e-Courts / Professional Development
    showCertificateSection: false, // Optional Module A: Certificate of Participation
    showEventGallery: false // Optional Module B: Event Photograph Gallery
  },

  /* --------------------------------------------------------------------------
   * PERSONAL & PROFESSIONAL IDENTITY
   * ------------------------------------------------------------------------ */
  advocate: {
    label: "ADVOCATE",
    fullName: "Adv. Pradip P. Patil",
    professionalName: "Adv. Pradip Patil",
    wordmark: "ADV. PRADIP P. PATIL",
    designation: "Senior Advocate", // Displayed as supplied without implying statutory conferral
    profession: "Advocate",
    locationShort: "Murtijapur, District Akola, Maharashtra",
    locationFull: "Murtijapur, District Akola, Maharashtra, India",
    heroIntroduction:
      "A professional profile reflecting legal practice, professional background, and association with the legal community.",
    images: {
      hero: {
        webp: heroPortraitWebp,
        fallback: heroPortraitJpg,
        alt: "Portrait photograph of Adv. Pradip P. Patil in formal advocate attire"
      },
      about: {
        webp: aboutPortraitWebp,
        fallback: aboutPortraitJpg,
        alt: "Adv. Pradip P. Patil seated in formal black advocate coat and white band"
      }
    }
  },

  /* --------------------------------------------------------------------------
   * CONTACT DETAILS
   * Update officeAddress, officeHours, and googleMapsUrl only after confirmation.
   * ------------------------------------------------------------------------ */
  contact: {
    phoneDisplay: "+91 97308 90353",
    phoneHref: "tel:+919730890353",
    email: "pradippatilpp1978@gmail.com",
    emailHref: "mailto:pradippatilpp1978@gmail.com",
    location: "Murtijapur, District Akola, Maharashtra, India",
    officeAddress: "Details to be updated.", // Replace with confirmed office address
    officeHours: "Details to be updated.", // Replace with confirmed working hours
    googleMapsUrl: "" // Add verified Google Maps link only after address is confirmed
  },

  /* --------------------------------------------------------------------------
   * ABOUT SECTION (SECTION 2)
   * Replace placeholder paragraphs with the advocate's approved biography.
   * ------------------------------------------------------------------------ */
  about: {
    eyebrow: "Professional Profile",
    heading: "About Adv. Pradip P. Patil",
    biographyParagraphs: [
      "This informational profile presents the professional background, contact details, and verified associations of Adv. Pradip P. Patil, practising in Murtijapur, District Akola, Maharashtra.",
      "Further biographical details, educational background, and verified records of legal practice will be updated upon confirmation."
    ],
    summaryFields: [
      { label: "Professional Name", value: "Adv. Pradip Patil" },
      { label: "Profession", value: "Advocate" },
      { label: "Location", value: "Murtijapur, District Akola, Maharashtra" },
      { label: "Professional Experience", value: "Details to be updated." },
      { label: "Educational Background", value: "Details to be updated." },
      { label: "Primary Association", value: "Nagar Parishad, Murtijapur" }
    ]
  },

  /* --------------------------------------------------------------------------
   * QUALIFICATIONS & PROFESSIONAL ENROLMENT (SECTION 3)
   * Do NOT add unverified degrees, years, or enrolment numbers.
   * ------------------------------------------------------------------------ */
  qualifications: {
    eyebrow: "Credentials",
    heading: "Qualifications & Professional Credentials",
    intro:
      "Formal academic qualifications, bar council enrolment, and bar association records are maintained below for factual reference.",
    items: [
      {
        label: "Educational Qualifications",
        value: "Details to be updated."
      },
      {
        label: "Law Degree",
        value: "Details to be updated."
      },
      {
        label: "Institution / Law College",
        value: "Details to be updated."
      },
      {
        label: "Graduation Year",
        value: "Details to be updated."
      },
      {
        label: "Advocate Enrolment Number",
        value: "Details to be updated."
      },
      {
        label: "Enrolment Date",
        value: "Details to be updated."
      },
      {
        label: "State Bar Council",
        value: "Details to be updated."
      },
      {
        label: "Bar Association Membership",
        value: "Details to be updated."
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * AREAS OF LEGAL PRACTICE (SECTION 4)
   * Indicative editable categories ONLY — confirm with the advocate before launch.
   * ------------------------------------------------------------------------ */
  practiceAreas: {
    eyebrow: "Indicative Categories",
    heading: "Areas of Legal Practice",
    note:
      "The categories listed below serve as editable placeholders pending confirmation by Adv. Pradip P. Patil and do not represent a claim of specialisation.",
    items: [
      {
        id: "civil",
        icon: "scale",
        title: "Civil Law",
        description:
          "General civil matters, suits, and procedural representation before appropriate forums. Details to be confirmed."
      },
      {
        id: "criminal",
        icon: "shield",
        title: "Criminal Law",
        description:
          "Representation and procedural assistance in criminal proceedings in accordance with applicable law. Details to be confirmed."
      },
      {
        id: "family",
        icon: "users",
        title: "Family Law",
        description:
          "Matters relating to domestic and family proceedings before competent courts. Details to be confirmed."
      },
      {
        id: "property",
        icon: "building",
        title: "Property Matters",
        description:
          "Title-related inquiries, land records, and immovable property disputes. Details to be confirmed."
      },
      {
        id: "documentation",
        icon: "fileText",
        title: "Legal Documentation",
        description:
          "Drafting and review of agreements, notices, affidavits, and formal instruments. Details to be confirmed."
      },
      {
        id: "other",
        icon: "landmark",
        title: "Other Practice Areas",
        description:
          "Additional confirmed areas of legal practice may be updated here after verification."
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * E-COURTS TRAINING & PROFESSIONAL DEVELOPMENT (SECTION 5 — OFF BY DEFAULT)
   * Allowed participationType values: "Attended" | "Conducted" | "Participated"
   * Enable via sectionVisibility.showTrainingSection = true AFTER confirmation.
   * ------------------------------------------------------------------------ */
  training: {
    eyebrow: "e-Courts & Continuing Education",
    heading: "Professional Development",
    intro:
      "Locations listed below are prepared for verified programme records. Confirm exact programme titles, years, and participation type before enabling this section.",
    entries: [
      {
        programmeName: "Details to be updated.",
        location: "Surat",
        year: "To be confirmed",
        participationType: "", // Set to "Attended", "Conducted", or "Participated"
        description: "Programme details to be updated after confirmation."
      },
      {
        programmeName: "Details to be updated.",
        location: "Bhopal",
        year: "To be confirmed",
        participationType: "",
        description: "Programme details to be updated after confirmation."
      },
      {
        programmeName: "Details to be updated.",
        location: "Bhusawal",
        year: "To be confirmed",
        participationType: "",
        description: "Programme details to be updated after confirmation."
      },
      {
        programmeName: "Details to be updated.",
        location: "Nashik",
        year: "To be confirmed",
        participationType: "",
        description: "Programme details to be updated after confirmation."
      },
      {
        programmeName: "Details to be updated.",
        location: "Manmad",
        year: "To be confirmed",
        participationType: "",
        description: "Programme details to be updated after confirmation."
      },
      {
        programmeName: "Details to be updated.",
        location: "Amravati",
        year: "To be confirmed",
        participationType: "",
        description: "Programme details to be updated after confirmation."
      },
      {
        programmeName: "Details to be updated.",
        location: "Karanja",
        year: "To be confirmed",
        participationType: "",
        description: "Programme details to be updated after confirmation."
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * PROFESSIONAL ASSOCIATIONS (SECTION 6)
   * Do NOT invent official authority or municipal titles.
   * ------------------------------------------------------------------------ */
  associations: {
    eyebrow: "Affiliations",
    heading: "Professional Associations",
    items: [
      {
        organisation: "Nagar Parishad, Murtijapur",
        designation: "Details to be updated.", // Replace with exact confirmed role
        period: "Details to be updated.",
        involvement:
          "Verified description of professional association to be added after confirmation."
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * OPTIONAL MODULE A: CERTIFICATE OF PARTICIPATION (OFF BY DEFAULT)
   * CRITICAL: Never frame this as Adv. Pradip P. Patil's personal Guinness World Record.
   * Enable via sectionVisibility.showCertificateSection = true when ready.
   * ------------------------------------------------------------------------ */
  certificate: {
    eyebrow: "Acknowledgement",
    heading: "Certificate of Participation",
    organisation: "Raj Path Infracon Pvt. Ltd.",
    acknowledgementText:
      "This certificate acknowledges Adv. Pradip P. Patil's contribution to the Guinness World Record achievement attained by Raj Path Infracon Pvt. Ltd.",
    recordDescription:
      "Continuous laying of bituminous concrete for more than 75 km in 105 hours and 33 minutes.",
    date: "June 7, 2022",
    location: "NH 53, between Akola and Amravati",
    signatory: "Jagdish Kadam, Chairman & Managing Director",
    imageUrl: "", // Import or set path to the original certificate image once uploaded
    imageAlt: "Certificate of Participation issued by Raj Path Infracon Pvt. Ltd.",
    accuracyNote:
      "The Guinness World Record cited above belongs to the organisation (Raj Path Infracon Pvt. Ltd.) and is referenced solely to note the certificate of participation."
  },

  /* --------------------------------------------------------------------------
   * OPTIONAL MODULE B: EVENT PHOTOGRAPH GALLERY (OFF BY DEFAULT)
   * Add actual uploaded photographs only; avoid invented event names or dates.
   * Enable via sectionVisibility.showEventGallery = true when ready.
   * ------------------------------------------------------------------------ */
  gallery: {
    eyebrow: "Photographs",
    heading: "Event Photograph Gallery",
    intro: "Original photographs supplied for archival reference.",
    images: [
      // Example entry format (uncomment and supply actual imported image):
      // {
      //   src: importedEventPhoto,
      //   alt: "Adv. Pradip P. Patil at a formal gathering"
      // }
    ]
  },

  /* --------------------------------------------------------------------------
   * MANDATORY FIRST-VISIT DISCLAIMER (BAR COUNCIL OF INDIA — RULE 36)
   * Displayed verbatim on first visit and in the website footer.
   * ------------------------------------------------------------------------ */
  disclaimer: {
    title: "DISCLAIMER",
    paragraphs: [
      "The information provided on this website is intended solely for general informational purposes.",
      "By accessing this website, you acknowledge that you are seeking this information voluntarily.",
      "This website is not intended to advertise or solicit legal work or clients. The content presented is factual and informational in nature.",
      "No information on this website should be interpreted as a promise, guarantee, or solicitation of legal services.",
      "Please proceed only if you understand and agree to this disclaimer."
    ],
    agreeLabel: "I Agree",
    exitLabel: "Exit",
    exitTitle: "Access Declined",
    exitMessage:
      "Thank you for visiting. In accordance with professional norms, access to the informational profile of Adv. Pradip P. Patil requires acknowledgement of the disclaimer."
  },

  /* --------------------------------------------------------------------------
   * DEVELOPER CREDIT
   * Exact spelling required: Manushri Manoj Kale
   * Do NOT invent email or phone numbers.
   * ------------------------------------------------------------------------ */
  developer: {
    label: "Designed & Developed by",
    name: "Manushri Manoj Kale",
    linkedinUrl: "https://www.linkedin.com/in/manushri-kale-653404357/",
    email: "", // Optional — add later
    phone: "" // Optional — add later
  },

  copyrightYear: "2026"
};
