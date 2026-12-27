/**
 * ============================================================================
 * CENTRAL DATA MANAGEMENT — ADV. PRADIP P. PATIL PORTFOLIO (DEMO SHOWCASE)
 * ============================================================================
 * Single source of truth for all website content.
 *
 * NOTE ON DEMONSTRATION CONTENT:
 * - This is a polished demonstration portfolio prepared for showcasing web
 *   design and development quality.
 * - Missing contact info, office address, consultation form destinations,
 *   sample articles, and illustrative testimonials use clearly marked DEMO
 *   placeholders rather than invented real-world legal credentials, court
 *   appearances, bar registration numbers, awards, or years of experience.
 * - Replace demo contact details with verified client information prior to
 *   publishing as a live practice website.
 *
 * Previous client-supplied details (kept commented for easy live handover):
 *   Phone: +91 97308 90353 (tel:+919730890353)
 *   Email: pradippatilpp1978@gmail.com
 */

import heroPortraitWebp from "../assets/images/adv-pradip-patil-hero.webp";
import heroPortraitJpg from "../assets/images/adv-pradip-patil-hero.jpg";
import aboutPortraitWebp from "../assets/images/adv-pradip-patil-about.webp";
import aboutPortraitJpg from "../assets/images/adv-pradip-patil-about.jpg";
import heroLawBgWebp from "../assets/images/hero-law-bg.webp";
import heroLawBgJpg from "../assets/images/hero-law-bg.jpg";
import insightCivilWebp from "../assets/images/insight-civil.webp";
import insightCivilJpg from "../assets/images/insight-civil.jpg";
import insightPropertyWebp from "../assets/images/insight-property.webp";
import insightPropertyJpg from "../assets/images/insight-property.jpg";
import insightConsumerWebp from "../assets/images/insight-consumer.webp";
import insightConsumerJpg from "../assets/images/insight-consumer.jpg";
import insightFamilyWebp from "../assets/images/insight-family.webp";
import insightFamilyJpg from "../assets/images/insight-family.jpg";

export const advocateData = {
  /* --------------------------------------------------------------------------
   * ADVOCATE IDENTITY & HERO
   * ------------------------------------------------------------------------ */
  advocate: {
    label: "SENIOR ADVOCATE · LEGAL COUNSEL",
    fullName: "Adv. Pradip P. Patil",
    professionalName: "Adv. Pradip Patil",
    wordmark: "ADV. PRADIP P. PATIL",
    designation: "Senior Advocate",
    tagline: "Professional Legal Services & Trusted Legal Guidance",
    heroHeadline: "Principled Representation. Thoughtful Legal Counsel.",
    locationShort: "Murtijapur, District Akola, Maharashtra",
    heroIntroduction:
      "Offering structured legal consultation, disciplined case preparation, and dignified representation across civil, criminal, family, property, consumer, and commercial matters.",
    images: {
      hero: {
        webp: heroPortraitWebp,
        fallback: heroPortraitJpg,
        alt: "Studio portrait of Adv. Pradip P. Patil in formal advocate attire"
      },
      heroBg: {
        webp: heroLawBgWebp,
        fallback: heroLawBgJpg,
        alt: "Classical courthouse colonnade architecture background"
      },
      about: {
        webp: aboutPortraitWebp,
        fallback: aboutPortraitJpg,
        alt: "Adv. Pradip P. Patil seated inside a wood-panelled legal chamber"
      }
    }
  },

  /* --------------------------------------------------------------------------
   * DEMO CONTACT DETAILS (Fictional placeholders for showcase safety)
   * Swap with real verified contact details before live client handover.
   * ------------------------------------------------------------------------ */
  contact: {
    isDemo: true,
    phoneDisplay: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    whatsappDigits: "919876543210",
    whatsappMessage:
      "Hello, I am reaching out through the demonstration portfolio website of Adv. Pradip P. Patil regarding a legal consultation enquiry.",
    email: "office.demo@example-chambers.in",
    emailHref: "mailto:office.demo@example-chambers.in",
    location: "Murtijapur, District Akola, Maharashtra, India",
    officeAddress:
      "Chamber No. 14, First Floor, Sample Law Chambers, Station Road, Murtijapur, Dist. Akola, Maharashtra 444107",
    officeHours: "Monday – Saturday · 10:00 AM – 6:30 PM (Demo Schedule)",
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=77.335%2C20.720%2C77.385%2C20.750&layer=mapnik&marker=20.734%2C77.360",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Murtijapur+Akola+Maharashtra+444107"
  },

  /* --------------------------------------------------------------------------
   * ABOUT SECTION
   * Written carefully without inventing years, degrees, awards, or victories.
   * ------------------------------------------------------------------------ */
  about: {
    eyebrow: "About the Advocate",
    heading: "Committed to Justice, Clarity, and Client-Focused Counsel.",
    biographyParagraphs: [
      "Adv. Pradip P. Patil maintains a principled legal profile grounded in careful legal study, clear communication, and respect for the rule of law. Every matter—whether a preventive document review or a contested proceeding—receives structured preparation and attentive professional guidance.",
      "With a calm, analytical perspective on Indian statutory and procedural law, the chambers assist individuals, families, and businesses in understanding their legal rights, available remedies, and realistic procedural timelines before taking formal action.",
      "Confidentiality, transparent fee and process discussions, and respectful representation guide every consultation—ensuring clients navigate complex legal decisions with clarity and confidence."
    ],
    pillars: [
      {
        title: "Commitment to Justice",
        text: "Ethical advocacy focused on fair procedure, reasoned arguments, and diligent protection of lawful rights."
      },
      {
        title: "Deep Legal Research",
        text: "Methodical examination of applicable Indian statutes, documentation, and procedural requirements."
      },
      {
        title: "Client-Focused Counsel",
        text: "Plain-language explanations designed to help clients make calm, informed legal decisions."
      }
    ],
    profileSnapshot: [
      { label: "Name", value: "Adv. Pradip P. Patil" },
      { label: "Designation", value: "Senior Advocate" },
      { label: "Practice Base", value: "Murtijapur, Dist. Akola, Maharashtra" },
      { label: "Primary Association", value: "Nagar Parishad, Murtijapur" },
      { label: "Languages", value: "Marathi · Hindi · English" },
      { label: "Consultation Mode", value: "In-Chamber & Prior Appointment" }
    ]
  },

  /* --------------------------------------------------------------------------
   * PRACTICE AREAS (All 7 requested categories with rich descriptions)
   * ------------------------------------------------------------------------ */
  practiceAreas: {
    eyebrow: "Practice Areas",
    heading: "Comprehensive Legal Guidance Across Core Domains.",
    intro:
      "Structured advisory, drafting, and representation tailored to individuals, families, and commercial entities across India's legal framework.",
    items: [
      {
        id: "civil-litigation",
        icon: "scale",
        title: "Civil Litigation",
        summary:
          "Strategic advisory and representation in contractual, declaratory, injunctive, and recovery proceedings before civil courts.",
        details: [
          "Declaration suits, permanent & temporary injunctions",
          "Breach of contract, specific performance & recovery claims",
          "Money suits, execution petitions & civil appeals",
          "Careful pleading preparation and documentary evidence review"
        ]
      },
      {
        id: "criminal-law",
        icon: "shield",
        title: "Criminal Law",
        summary:
          "Confidential, rights-focused legal guidance and defence representation adhering strictly to criminal procedure and due process.",
        details: [
          "Regular & anticipatory bail application assistance",
          "Drafting complaints, replies, and statutory representations",
          "Trial preparation, cross-examination planning & legal research",
          "Guidance on procedural safeguards under Indian criminal law"
        ]
      },
      {
        id: "family-matrimonial",
        icon: "users",
        title: "Family and Matrimonial Law",
        summary:
          "Discreet, empathetic legal counsel in sensitive domestic matters with an emphasis on dignified resolution and long-term fairness.",
        details: [
          "Mutual-consent & contested matrimonial proceedings",
          "Maintenance, alimony & domestic welfare remedies",
          "Child custody, visitation & guardianship guidance",
          "Mediation-oriented settlement drafting & counselling"
        ]
      },
      {
        id: "property-real-estate",
        icon: "building",
        title: "Property and Real Estate Disputes",
        summary:
          "Thorough examination of land records, title chains, succession claims, and immovable property disputes across rural and urban holdings.",
        details: [
          "Title verification, encumbrance checks & 7/12 extract review",
          "Partition suits, boundary disputes & possession claims",
          "Landlord–tenant, leave-and-license & eviction matters",
          "Sale deeds, gift deeds, wills & succession documentation"
        ]
      },
      {
        id: "consumer-protection",
        icon: "shieldCheck",
        title: "Consumer Protection",
        summary:
          "Structured legal remedies for deficiency in services, unfair trade practices, defective products, and banking or insurance disputes.",
        details: [
          "Legal notices & pre-complaint negotiation strategy",
          "Drafting complaints under the Consumer Protection Act, 2019",
          "Insurance claim repudiation & builder delay disputes",
          "Representation before District & State Consumer Commissions"
        ]
      },
      {
        id: "corporate-business",
        icon: "briefcase",
        title: "Corporate and Business Law",
        summary:
          "Practical commercial guidance helping enterprises manage contracts, partnerships, statutory notices, and routine compliance.",
        details: [
          "Partnership deeds, vendor contracts & service agreements",
          "Commercial recovery notices & cheque-dishonour guidance",
          "Regulatory correspondence & risk-mitigation advisory",
          "Pre-dispute negotiation and structured resolution planning"
        ]
      },
      {
        id: "documentation-consultation",
        icon: "fileText",
        title: "Documentation and Legal Consultation",
        summary:
          "Precise legal drafting and calm preventive advice designed to avoid ambiguity and safeguard parties before obligations arise.",
        details: [
          "Legal notices, replies, affidavits & indemnity bonds",
          "Power of attorney, wills, memoranda & MOUs",
          "Lease, leave-and-license & settlement agreements",
          "Structured second-opinion legal document reviews"
        ]
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * EXPERIENCE & EXPERTISE (Zero invented years, courts, or win counts)
   * ------------------------------------------------------------------------ */
  expertise: {
    eyebrow: "Experience & Expertise",
    heading: "Disciplined Preparation at Every Stage of a Legal Matter.",
    intro:
      "Sound advocacy begins long before a hearing date—it is built on careful listening, accurate paperwork, clear statutory interpretation, and honest advice.",
    pillars: [
      {
        step: "01",
        icon: "compass",
        title: "Thorough Legal Consultation",
        description:
          "Every engagement begins with an unhurried, confidential review of facts, timelines, documents, and practical legal options."
      },
      {
        step: "02",
        icon: "bookOpen",
        title: "Structured Case Preparation",
        description:
          "Systematic indexing of records, chronology drafting, statutory mapping, and examination of supporting precedents before action."
      },
      {
        step: "03",
        icon: "fileSignature",
        title: "Precision Legal Drafting",
        description:
          "Clear, unambiguous pleadings, legal notices, affidavits, and contracts drafted to stand up to formal scrutiny."
      },
      {
        step: "04",
        icon: "landmark",
        title: "Composed Representation",
        description:
          "Respectful, fact-driven advocacy rooted in courtroom decorum, ethical standards, and timely procedural follow-through."
      }
    ],
    workflowLabel: "How a Matter Progresses",
    workflowSteps: [
      { title: "Initial Listening", text: "Understand the dispute, goals, and urgency." },
      { title: "Document Review", text: "Audit records, agreements, and statutory notices." },
      { title: "Legal Strategy", text: "Outline options, risks, and realistic steps." },
      { title: "Execution & Updates", text: "Timely drafting, filings, and clear status updates." }
    ]
  },

  /* --------------------------------------------------------------------------
   * WHY CHOOSE US (Exact 6 required points)
   * ------------------------------------------------------------------------ */
  whyChooseUs: {
    eyebrow: "Why Choose Us",
    heading: "Grounded in Ethics, Preparation, and Respect.",
    intro:
      "A professional legal relationship depends on trust, discretion, and honest guidance at every step.",
    items: [
      {
        icon: "scale",
        title: "Professional Legal Guidance",
        description:
          "Reasoned, statute-based counsel focused on practical legal remedies rather than empty assurances."
      },
      {
        icon: "heartHandshake",
        title: "Client-Focused Approach",
        description:
          "Attentive listening and tailored guidance respecting each client's unique circumstances and priorities."
      },
      {
        icon: "messageSquare",
        title: "Transparent Communication",
        description:
          "Straightforward explanations of procedures, documentation needs, and realistic next steps."
      },
      {
        icon: "clipboardCheck",
        title: "Thorough Case Preparation",
        description:
          "Careful scrutiny of facts, timelines, agreements, and relevant authorities prior to drafting or filing."
      },
      {
        icon: "lock",
        title: "Confidential Consultations",
        description:
          "Strict discretion across sensitive personal, family, property, and commercial discussions."
      },
      {
        icon: "lifeBuoy",
        title: "Dedicated Legal Support",
        description:
          "Steady follow-up and clear status updates from preliminary legal notice through resolution."
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * LEGAL INSIGHTS / LATEST UPDATES (4 realistic sample Indian law articles)
   * ------------------------------------------------------------------------ */
  insights: {
    eyebrow: "Legal Insights · Sample Articles",
    heading: "Latest Updates & Legal Perspectives.",
    intro:
      "Illustrative educational articles exploring everyday principles of Indian law for demonstration purposes. These articles are general information, not formal legal advice.",
    articles: [
      {
        id: "civil-injunctions",
        category: "Civil Law",
        readTime: "4 min read",
        date: "Sample Article · 2026",
        title: "Understanding Temporary Injunctions Under Order 39 of the CPC",
        excerpt:
          "An overview of the three established principles civil courts consider before granting interim protection to preserve disputed property or rights.",
        image: {
          webp: insightCivilWebp,
          fallback: insightCivilJpg,
          alt: "Brass scales of justice and gavel resting on a wooden chamber desk"
        },
        body: [
          "In civil litigation, final disposal of a suit can take time. Where there is an immediate risk that a disputed property may be alienated, altered, or damaged—or a lawful right irreversibly disturbed—the Code of Civil Procedure, 1908 empowers courts to grant temporary injunctions under Order 39, Rules 1 and 2.",
          "Indian courts consistently examine three core parameters when deciding an interim injunction application: (1) whether the applicant shows a prima facie case, (2) where the balance of convenience lies, and (3) whether refusal would result in irreparable injury that cannot be adequately compensated by money.",
          "Because interim relief is equitable in nature, courts expect full candour in pleadings, accurate documentary support, and prompt filing without unexplained delay. Well-prepared chronologies and certified records play a decisive role in presenting an interim application clearly.",
          "Demo Note: This sample overview is provided strictly for general demonstration purposes and does not constitute case-specific legal advice."
        ]
      },
      {
        id: "property-due-diligence",
        category: "Property Law",
        readTime: "5 min read",
        date: "Sample Article · 2026",
        title: "Essential Property Due Diligence Checklist Before Buying Land in Maharashtra",
        excerpt:
          "Key title records, 7/12 extracts, encumbrance checks, and registration steps that help prevent future ownership disputes.",
        image: {
          webp: insightPropertyWebp,
          fallback: insightPropertyJpg,
          alt: "Silver fountain pen poised to sign a formal legal property agreement"
        },
        body: [
          "Purchasing immovable property—whether agricultural land, a residential plot, or a flat—requires disciplined document verification before signing an agreement or transferring funds.",
          "In Maharashtra, buyers generally review the 7/12 (Satbara) extract and mutation entries (Ferfar) for rural or semi-urban parcels, alongside Property Cards for urban plots, tracing clear title history over an adequate period. Checking for mortgages, court attachments, pending litigation, easement rights, and local zoning permissions helps uncover hidden risks early.",
          "Equally important is verifying that the seller holds lawful capacity to transfer the property—especially in joint-family, inherited, or Power of Attorney transactions—followed by accurate stamp duty assessment and formal registration under the Registration Act, 1908.",
          "Demo Note: This sample article illustrates editorial legal content for portfolio showcase purposes and is not a substitute for property-specific title scrutiny."
        ]
      },
      {
        id: "consumer-rights-2019",
        category: "Consumer Protection",
        readTime: "4 min read",
        date: "Sample Article · 2026",
        title: "Key Consumer Remedies Under the Consumer Protection Act, 2019",
        excerpt:
          "How digital filing, e-commerce accountability, pecuniary jurisdiction, and mediation streamline everyday consumer grievance redressal.",
        image: {
          webp: insightConsumerWebp,
          fallback: insightConsumerJpg,
          alt: "Classical fluted stone courthouse columns with warm architectural shadows"
        },
        body: [
          "The Consumer Protection Act, 2019 modernized India's consumer dispute framework by strengthening protections against defective goods, deficient services, misleading advertisements, and unfair trade practices—including online and e-commerce transactions.",
          "Notably, consumers may now file complaints where they reside or personally work for gain, rather than travelling exclusively to the opposite party's headquarters. The statute also encourages early resolution through court-annexed mediation where both parties are willing to settle amicably.",
          "Maintaining clear invoices, warranty cards, payment receipts, email correspondence, and a concise written legal notice before filing typically strengthens a consumer complaint and expedites commission review.",
          "Demo Note: Sample informational article created to showcase the Legal Insights layout on this demonstration portfolio."
        ]
      },
      {
        id: "family-mediation",
        category: "Family Law",
        readTime: "4 min read",
        date: "Sample Article · 2026",
        title: "The Role of Mediation and Dignity in Matrimonial & Family Disputes",
        excerpt:
          "Why structured dialogue, confidentiality, and realistic legal drafting often protect families and children better than prolonged confrontation.",
        image: {
          webp: insightFamilyWebp,
          fallback: insightFamilyJpg,
          alt: "Dark wood legal library bookshelf with antique bound volumes and brass statue"
        },
        body: [
          "Family and matrimonial disagreements carry emotional as well as legal weight. Under Indian family law and the Family Courts Act, 1984, courts place strong emphasis on conciliation and respectful mediation before pushing matters into protracted adversarial trials.",
          "Structured mediation enables parties to discuss practical arrangements—including maintenance, property division, return of belongings, and child visitation schedules—inside a private, non-confrontational setting guided by realistic legal awareness.",
          "When terms are reached voluntarily, careful drafting of consent terms ensures clarity, enforceability, and minimal scope for future misunderstanding—preserving dignity for everyone involved.",
          "Demo Note: Illustrative sample article included solely to demonstrate layout and typography."
        ]
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * ILLUSTRATIVE TESTIMONIAL PLACEHOLDERS (Explicitly labeled as Demo Samples)
   * ------------------------------------------------------------------------ */
  testimonials: {
    eyebrow: "Illustrative Feedback · Demo Samples",
    heading: "Sample Client Feedback Layout.",
    note:
      "Demonstration content only — these fictional sample statements showcase how verified client reflections may appear in a commercial layout and are NOT genuine client reviews.",
    items: [
      {
        quote:
          "Every step of the paperwork and legal notice process was explained in clear, everyday language before we moved forward. Having calm, structured guidance removed a great deal of confusion.",
        author: "Sample Client Profile A",
        category: "Demo · Property Documentation",
        badge: "Fictional Demo Sample"
      },
      {
        quote:
          "Discussions were confidential, respectful, and realistic about possible timelines. We valued receiving honest procedural clarity rather than exaggerated promises.",
        author: "Sample Client Profile B",
        category: "Demo · Family Consultation",
        badge: "Fictional Demo Sample"
      },
      {
        quote:
          "The written agreement review highlighted key clauses we had overlooked and helped us resolve ambiguity calmly before signing.",
        author: "Sample Client Profile C",
        category: "Demo · Commercial Advisory",
        badge: "Fictional Demo Sample"
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * PROFESSIONAL ASSOCIATIONS
   * ------------------------------------------------------------------------ */
  associations: {
    eyebrow: "Professional Association",
    heading: "Associated with Nagar Parishad, Murtijapur.",
    description:
      "Maintaining active engagement with the local civic and legal community in Murtijapur, District Akola, Maharashtra—upholding professional decorum and community-facing legal awareness."
  },

  /* --------------------------------------------------------------------------
   * DEVELOPER CREDIT
   * Exact spelling required: Manushri Manoj Kale
   * ------------------------------------------------------------------------ */
  developer: {
    label: "Designed & Developed by",
    name: "Manushri Manoj Kale",
    linkedinUrl: "https://www.linkedin.com/in/manushri-kale-653404357/"
  },

  copyrightYear: "2026"
};
