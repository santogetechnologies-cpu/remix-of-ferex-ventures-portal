export type DivisionId = "education" | "trade" | "digital";

export type ServiceStatus = "active" | "in-development" | "planned";

export interface DivisionService {
  id: string;
  label: string;
  status: ServiceStatus;
}

export interface BusinessDivision {
  id: DivisionId;
  number: string;
  name: string;
  shortName: string;
  verticalLabel: string;
  tagline: string;
  overview: string;
  groupRole: string;
  statusLabel: string;
  officialUrl?: string;
  officialUrlLabel?: string;
  portalNote?: string;
  ctaLabel: string;
  services: DivisionService[];
  currentHighlights?: string[];
  plannedHighlights?: string[];
  processSteps?: string[];
}

export interface LeadershipProfile {
  id: string;
  name: string;
  role: string;
  division: string;
  bio: string;
  expertise: string[];
  photoUrl?: string;
  verifiedSource: string;
  isPlaceholder?: boolean;
}

export type PartnershipCategory =
  | "University Partnerships"
  | "International Educational Institutions"
  | "Global Suppliers"
  | "Import / Export Buyers"
  | "Commercial Partners"
  | "Technology Collaborators";

export interface PartnerEntry {
  id: string;
  name: string;
  category: PartnershipCategory;
  status: "confirmed" | "ongoing";
  country: string;
  description: string;
  logoUrl?: string;
  websiteUrl?: string;
}

export interface PresenceTier {
  id: "registered" | "operational" | "served" | "planned";
  number: string;
  label: string;
  badge: string;
  summary: string;
  locations: {
    region: string;
    detail: string;
    status: string;
  }[];
}

export interface NewsItem {
  id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  verified: boolean;
}

export type EnquiryCategory =
  | "General Corporate Enquiries"
  | "Education Partnerships"
  | "Global Trade Enquiries"
  | "Digital Solutions"
  | "Business Collaborations";

export type EnquiryStatus = "New" | "In Review" | "Responded" | "Archived";

export interface EnquiryRecord {
  id: string;
  createdAt: string;
  name: string;
  organization: string;
  email: string;
  phone: string;
  country: string;
  category: EnquiryCategory;
  message: string;
  status: EnquiryStatus;
}

export interface CorporateInfo {
  legalName: string;
  brandName: string;
  tagline: string;
  heroEyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroSubtitle: string;
  introduction: string;
  background: string;
  whyEstablished: string;
  businessModel: string;
  indiaPolandSummary: string;
  growthAmbitions: string;
  vision: string;
  mission: string;
  businessPhilosophy: string;
  internationalOrientation: string;
  coreValues: { title: string; description: string }[];
  objectives: string[];
  growthStrategy: { phase: string; title: string; description: string }[];
  statutory: {
    cin: string;
    incorporationDate: string;
    governingAct: string;
    companyCategory: string;
    rocAuthority: string;
    registrarName: string;
    pan: string;
    tan: string;
    gstStatus: string;
    iecStatus: string;
    registeredAddress: string;
    mcaPortalUrl: string;
    disclaimer: string;
  };
}

export interface ContactInfo {
  corporateEmail: string;
  educationEmail: string;
  tradeEmail: string;
  digitalEmail: string;
  phone: string;
  whatsapp: string;
  officeHours: string;
  websiteUrl: string;
  educationWebsiteUrl: string;
  registeredOffice: string;
  polandNote: string;
  contactNote: string;
}

export interface SiteContent {
  corporate: CorporateInfo;
  divisions: BusinessDivision[];
  presenceTiers: PresenceTier[];
  leadership: LeadershipProfile[];
  partners: PartnerEntry[];
  news: NewsItem[];
  contact: ContactInfo;
  faqs: { question: string; answer: string }[];
  lastUpdated: string;
}

export const ENQUIRY_CATEGORIES: EnquiryCategory[] = [
  "General Corporate Enquiries",
  "Education Partnerships",
  "Global Trade Enquiries",
  "Digital Solutions",
  "Business Collaborations",
];

export const PARTNERSHIP_CATEGORIES: PartnershipCategory[] = [
  "University Partnerships",
  "International Educational Institutions",
  "Global Suppliers",
  "Import / Export Buyers",
  "Commercial Partners",
  "Technology Collaborators",
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  corporate: {
    legalName: "FEREX VENTURES PRIVATE LIMITED",
    brandName: "FEREX",
    tagline: "Connecting Education, Global Trade & Digital Innovation",
    heroEyebrow: "CIN: U46900KL2026PTC100662 · India–Poland Business Group",
    heroTitle: "Structured for",
    heroAccent: "International Growth.",
    heroSubtitle:
      "FEREX VENTURES PRIVATE LIMITED is an Indian private limited corporate group operating across three focused verticals: FEREX Education, FEREX Global Trade, and FEREX Digital.",
    introduction:
      "FEREX VENTURES PRIVATE LIMITED is a diversified corporate entity incorporated in India on 5 February 2026 under the Companies Act, 2013. Designed as a unified parent structure, the company coordinates specialized operations in international education advisory, cross-border commercial trade, and digital technology solutions—building transparent, process-led relationships connecting India with Poland and broader international markets.",
    background:
      "Registered under the Registrar of Companies, Central Registration Centre (Ministry of Corporate Affairs, Government of India), with its registered office in Kothamangalam, Ernakulam, Kerala, FEREX Ventures establishes formal corporate governance from day one so universities, suppliers, buyers, and enterprise clients engage with a verifiable, structured organization.",
    whyEstablished:
      "Cross-border opportunities often fragment across disconnected advisors, unverified intermediaries, and manual workflows. FEREX Ventures was established to bring education pathways, commercial sourcing, and digital execution under one accountable corporate umbrella.",
    businessModel:
      "The group operates a unified multi-vertical model: each division retains domain-specific processes, client channels, and roadmaps while drawing on shared corporate governance, statutory compliance, international networks, and internal technology systems built by FEREX Digital.",
    indiaPolandSummary:
      "India serves as the group's registered corporate base and talent-and-demand hub, while Poland anchors our European orientation—initially through international education pathways and extending progressively into bilateral trade exploration and digital collaboration.",
    growthAmbitions:
      "Rather than rapid, unsupported expansion, our growth plan prioritizes verifiable partner agreements, compliant operational readiness, and phased entry into European and international corridors as each division matures.",
    vision:
      "To build a credible, internationally oriented business group recognized for transparent governance, disciplined cross-border execution, and enduring institutional partnerships between India and Europe.",
    mission:
      "To simplify international education, enable structured cross-border trade, and deliver practical digital systems—guided by accurate communication, documented processes, and long-term partner value.",
    businessPhilosophy:
      "Understand the requirement thoroughly. Communicate honestly about current capabilities and timelines. Document every process clearly. Build relationships designed to endure beyond a single transaction.",
    internationalOrientation:
      "Every vertical inside FEREX Ventures is architected for cross-border interoperability—aligning academic documentation standards, international commercial paperwork, and globally accessible digital platforms.",
    coreValues: [
      {
        title: "Verified Integrity",
        description:
          "Accurate corporate records, transparent capability labeling, and honest communication with every partner and applicant.",
      },
      {
        title: "Structured Governance",
        description:
          "Operating within formal Indian corporate law and documented workflows across education, trade, and technology.",
      },
      {
        title: "Cross-Border Readiness",
        description:
          "Bridging India and Poland with practical cultural, regulatory, and operational fluency.",
      },
      {
        title: "Unified Accountability",
        description:
          "Three distinct verticals governed under one corporate identity rather than fragmented standalone ventures.",
      },
      {
        title: "Process Discipline",
        description:
          "Traceable checklists, clear milestone handoffs, and portal-backed visibility replace ad-hoc guesswork.",
      },
      {
        title: "Technology Enablement",
        description:
          "Using modern web platforms and automation to streamline student journeys, trade coordination, and partner reporting.",
      },
    ],
    objectives: [
      "Maintain full statutory and corporate transparency under the Ministry of Corporate Affairs, Government of India.",
      "Strengthen FEREX Education as a dependable pathway for students pursuing higher education in Poland and Europe.",
      "Develop structured, compliant import-export and global sourcing workflows under FEREX Global Trade.",
      "Support group operations and external clients through practical software and automation built by FEREX Digital.",
      "Formalize verified university, commercial, and technology partnerships supported by documented agreements.",
    ],
    growthStrategy: [
      {
        phase: "Foundation",
        title: "Governance & Education Core",
        description:
          "Anchor statutory compliance in India, scale the FEREX Education advisory workflow and student portal, and establish verified documentation standards.",
      },
      {
        phase: "Expansion",
        title: "Corridor & Trade Readiness",
        description:
          "Complete applicable trade registrations (such as GST and IEC upon operational activation), formalize buyer-supplier networks, and deepen India–Poland institutional ties.",
      },
      {
        phase: "Integration",
        title: "Digital Scale & Group Synergy",
        description:
          "Expand FEREX Digital's client offerings and cross-border platforms to connect partner institutions, commercial counterparts, and students seamlessly.",
      },
    ],
    statutory: {
      cin: "U46900KL2026PTC100662",
      incorporationDate: "5 February 2026",
      governingAct: "Companies Act, 2013 (18 of 2013)",
      companyCategory: "Company Limited by Shares",
      rocAuthority:
        "Registrar of Companies, Central Registration Centre, Ministry of Corporate Affairs, Government of India",
      registrarName: "Reshu Jain (Manesar)",
      pan: "AAGCF8602A",
      tan: "CHNF04850G",
      gstStatus: "Pending publication — update in Management Portal once verified",
      iecStatus: "Pending publication — update in Management Portal once verified",
      registeredAddress:
        "12/640, Thachukuzhi, Companipady Road, Nellikuzhy, Kothamangalam, Ernakulam – 686691, Kerala, India",
      mcaPortalUrl: "https://www.mca.gov.in",
      disclaimer:
        "The Certificate of Incorporation evidences incorporation of the company on the basis of documents and declarations of the applicant(s). It is neither a license nor permission to conduct business or solicit deposits or funds from the public. Permission of sector regulators is necessary wherever required. Registration status can be verified on mca.gov.in.",
    },
  },
  divisions: [
    {
      id: "education",
      number: "01",
      name: "FEREX Education",
      shortName: "Education",
      verticalLabel: "International Education Vertical",
      tagline: "Guided Pathways to European & International Higher Education.",
      overview:
        "FEREX Education serves as the group's international education consultancy vertical—supporting prospective students and families from initial program exploration through university applications, documentation, visa preparation, and arrival transition, centered on Poland and European destinations.",
      groupRole:
        "Establishes the group's people-to-people bridge between India and Europe, building direct institutional familiarity and supporting students through structured digital tracking.",
      statusLabel: "Active Vertical",
      officialUrl: "https://ferexeducation.com/",
      officialUrlLabel: "Visit ferexeducation.com",
      portalNote:
        "Dedicated digital support through the FEREX Student Portal gives applicants organized visibility over application milestones, documentation checklists, and advisory communication.",
      ctaLabel: "Discuss Education Partnerships",
      services: [
        { id: "edu-1", label: "International education consultancy", status: "active" },
        { id: "edu-2", label: "Study-abroad guidance", status: "active" },
        { id: "edu-3", label: "University & course selection assistance", status: "active" },
        { id: "edu-4", label: "Student application support", status: "active" },
        { id: "edu-5", label: "Documentation & visa guidance", status: "active" },
        { id: "edu-6", label: "Pre-departure & post-arrival assistance", status: "active" },
        { id: "edu-7", label: "FEREX Student Portal support & tracking", status: "active" },
        { id: "edu-8", label: "Document legalization & legalization guidance", status: "active" },
      ],
    },
    {
      id: "trade",
      number: "02",
      name: "FEREX Global Trade",
      shortName: "Global Trade",
      verticalLabel: "International Trade Vertical",
      tagline: "Structured Cross-Border Sourcing & Commercial Coordination.",
      overview:
        "FEREX Global Trade represents the group's international commercial vertical. We are establishing structured frameworks connecting Indian and international suppliers and buyers across import-export coordination, sourcing, and commercial documentation.",
      groupRole:
        "Extends the group's India–Poland and cross-border relationships into B2B commercial trade—leveraging disciplined documentation practices and digital tracking across supply chains.",
      statusLabel: "Developing Vertical · Phased Rollout",
      ctaLabel: "Submit Trade Enquiry",
      currentHighlights: [
        "Commercial requirement intake & opportunity scoping",
        "Initial supplier & buyer network development",
        "Cross-border trade feasibility & documentation planning",
        "Direct corporate coordination for prospective import/export enquiries",
      ],
      plannedHighlights: [
        "Active import & export execution upon completion of applicable statutory registrations (including IEC & GST)",
        "Expanded bilateral India–Poland sourcing corridors",
        "End-to-end shipment, customs & compliance coordination partnerships",
        "Long-term recurring commercial distribution frameworks",
      ],
      processSteps: ["Enquiry", "Scoping", "Documentation", "Coordination", "Fulfilment"],
      services: [
        { id: "trd-1", label: "International import & export", status: "planned" },
        { id: "trd-2", label: "Global sourcing & buyer-supplier matching", status: "active" },
        { id: "trd-3", label: "Supplier & buyer relationship management", status: "active" },
        { id: "trd-4", label: "International trading opportunity assessment", status: "active" },
        { id: "trd-5", label: "Cross-border commercial activities", status: "planned" },
        { id: "trd-6", label: "Import / export documentation coordination", status: "planned" },
      ],
    },
    {
      id: "digital",
      number: "03",
      name: "FEREX Digital",
      shortName: "Digital",
      verticalLabel: "Technology & Digital Innovation Vertical",
      tagline: "Software Platforms, Web Engineering & Workflow Automation.",
      overview:
        "FEREX Digital is the group's internal technology engine and external digital solutions vertical. It develops modern websites, operational portals, and business workflow tools powering FEREX divisions as well as select business requirements.",
      groupRole:
        "Delivers the software backbone—including corporate portals and the FEREX Student Portal ecosystem—while translating real operational experience into scalable technology solutions.",
      statusLabel: "Active & Expanding",
      ctaLabel: "Discuss Digital Solutions",
      currentHighlights: [
        "Modern corporate websites & responsive web applications",
        "Student & operational workflow portals (supporting the FEREX ecosystem)",
        "Structured UI/UX architecture & brand-aligned digital presence",
        "Business process mapping & lightweight workflow automation",
      ],
      plannedHighlights: [
        "Modular enterprise automation suites & custom analytics dashboards",
        "Cross-border trade documentation & tracking toolsets",
        "Expanded external enterprise digital transformation engagements",
      ],
      services: [
        { id: "dig-1", label: "Software development", status: "active" },
        { id: "dig-2", label: "Digital products & web platforms", status: "active" },
        { id: "dig-3", label: "Web & responsive application development", status: "active" },
        { id: "dig-4", label: "Business workflow automation", status: "active" },
        { id: "dig-5", label: "Custom mobile & cross-platform apps", status: "in-development" },
        { id: "dig-6", label: "Enterprise digital transformation suites", status: "in-development" },
        { id: "dig-7", label: "Trade & partner management portals", status: "in-development" },
        { id: "dig-8", label: "Technology advisory & integration", status: "active" },
      ],
    },
  ],
  presenceTiers: [
    {
      id: "registered",
      number: "01",
      label: "Registered Corporate Location",
      badge: "Verified RoC Record",
      summary:
        "Official legal seat of FEREX VENTURES PRIVATE LIMITED as recorded with the Ministry of Corporate Affairs, Government of India.",
      locations: [
        {
          region: "Kerala, India",
          detail:
            "12/640, Thachukuzhi, Companipady Road, Nellikuzhy, Kothamangalam, Ernakulam – 686691",
          status: "Registered Office",
        },
      ],
    },
    {
      id: "operational",
      number: "02",
      label: "Operational Locations",
      badge: "Current Operations",
      summary:
        "Locations from which current administrative, advisory, and digital coordination activities are managed. We do not list planned offices as existing branches.",
      locations: [
        {
          region: "India (Kerala Base)",
          detail:
            "Core corporate administration, student advisory coordination, digital engineering, and trade scoping.",
          status: "Active Base",
        },
      ],
    },
    {
      id: "served",
      number: "03",
      label: "Markets Currently Served",
      badge: "Active Corridors",
      summary:
        "Regions connected through active international education advisory, digital portals, and prospective commercial dialogue.",
      locations: [
        {
          region: "India",
          detail: "Prospective students, families, and digital/commercial enquiry counterparts.",
          status: "Active Market",
        },
        {
          region: "Poland & European Study Destinations",
          detail:
            "Primary focus corridor for FEREX Education admissions guidance and institutional outreach (including Germany, Italy, Spain, and France pathways as supported via ferexeducation.com).",
          status: "Education Corridor",
        },
      ],
    },
    {
      id: "planned",
      number: "04",
      label: "Planned Expansion Markets",
      badge: "Planned — Not Yet Existing Offices",
      summary:
        "Target markets under strategic evaluation and partnership development. These are future ambitions and are not currently registered branch offices.",
      locations: [
        {
          region: "Poland (Local Liaison & Trade Presence)",
          detail:
            "Planned formal operational expansion to deepen university relations, post-arrival support, and bilateral trade coordination.",
          status: "Planned",
        },
        {
          region: "Broader EU & International Trade Corridors",
          detail:
            "Phased exploration of European sourcing, import-export buyers, and technology collaborations subject to regulatory readiness.",
          status: "Planned",
        },
      ],
    },
  ],
  leadership: [
    {
      id: "dir-akhil",
      name: "Akhil Manoj",
      role: "Managing Director",
      division: "Group Leadership · Board of Directors",
      bio: "Verified Board Director of FEREX VENTURES PRIVATE LIMITED (CIN: U46900KL2026PTC100662). Full approved executive biography and approved portrait photography can be published directly through the Management Content Portal.",
      expertise: [
        "Corporate Strategy",
        "Group Governance",
        "International Education & Europe Orientation",
      ],
      verifiedSource: "MCA Corporate Registry Record",
    },
    {
      id: "dir-manoj",
      name: "Manoj Kanjiravila Nadarajan",
      role: "Director",
      division: "Group Leadership · Board of Directors",
      bio: "Verified Board Director of FEREX VENTURES PRIVATE LIMITED (CIN: U46900KL2026PTC100662). Full approved professional biography and approved portrait photography can be published directly through the Management Content Portal.",
      expertise: ["Board Oversight", "Corporate Operations", "Business Development"],
      verifiedSource: "MCA Corporate Registry Record",
    },
    {
      id: "head-divisions",
      name: "Division Leadership Appointments",
      role: "Education · Global Trade · Digital Leads",
      division: "Management Team — Editable in CMS",
      bio: "Individual division head profiles are published here only once names, verified professional histories, and approved photographs are cleared by management.",
      expertise: ["FEREX Education", "FEREX Global Trade", "FEREX Digital"],
      verifiedSource: "Pending Management Publication",
      isPlaceholder: true,
    },
  ],
  partners: [],
  news: [
    {
      id: "news-incorp",
      date: "5 February 2026",
      category: "Corporate Governance",
      title: "FEREX VENTURES PRIVATE LIMITED Formally Incorporated in India",
      summary:
        "Incorporated under the Companies Act, 2013 (CIN: U46900KL2026PTC100662) through the Central Registration Centre, Ministry of Corporate Affairs, Government of India, with its registered office in Ernakulam, Kerala.",
      verified: true,
    },
    {
      id: "news-edu-portal",
      date: "2026",
      category: "FEREX Education",
      title: "International Education Vertical Live at ferexeducation.com",
      summary:
        "FEREX Education serves prospective students pursuing higher education in Poland and Europe with structured guidance covering university selection, applications, documentation, and the FEREX Student Portal.",
      verified: true,
    },
    {
      id: "news-digital-profile",
      date: "2026",
      category: "Corporate Communication",
      title: "Unified Corporate Profile & Enquiry Routing Launched",
      summary:
        "The refreshed corporate portal consolidates verified statutory records, three-division transparency (Education, Global Trade, Digital), and structured enquiry routing for institutions, buyers, and collaborators.",
      verified: true,
    },
  ],
  contact: {
    corporateEmail: "",
    educationEmail: "",
    tradeEmail: "",
    digitalEmail: "",
    phone: "",
    whatsapp: "",
    officeHours: "Monday – Saturday · IST (Business Hours)",
    websiteUrl: "https://www.ferexventures.com/",
    educationWebsiteUrl: "https://ferexeducation.com/",
    registeredOffice:
      "12/640, Thachukuzhi, Companipady Road, Nellikuzhy, Kothamangalam, Ernakulam – 686691, Kerala, India",
    polandNote: "International corridor focus — no registered branch address published.",
    contactNote:
      "Official email addresses and verified direct telephone numbers can be configured by management inside the Management Portal (/admin). Use the structured enquiry form to route your message directly to the right division.",
  },
  faqs: [
    {
      question: "What is FEREX VENTURES PRIVATE LIMITED?",
      answer:
        "FEREX VENTURES PRIVATE LIMITED (CIN: U46900KL2026PTC100662) is a private limited company incorporated in India on 5 February 2026 under the Companies Act, 2013. It serves as the parent corporate group for three verticals: FEREX Education, FEREX Global Trade, and FEREX Digital.",
    },
    {
      question: "Which divisions operate under FEREX Ventures?",
      answer:
        "The corporate group features strictly three business divisions: FEREX Education (international education consultancy), FEREX Global Trade (international import/export and sourcing vertical), and FEREX Digital (software, web platforms, and workflow automation).",
    },
    {
      question: "Where is the official website for FEREX Education?",
      answer:
        "FEREX Education operates its dedicated vertical website at https://ferexeducation.com/, providing study-abroad advisory information and access to the FEREX Student Portal.",
    },
    {
      question: "Does FEREX Ventures already have a registered office in Poland?",
      answer:
        "No. Our registered corporate office is in Kothamangalam, Ernakulam, Kerala, India (as recorded with the Ministry of Corporate Affairs). Poland is a key international market connection and planned expansion area—not currently described as an existing registered branch office.",
    },
    {
      question: "How can universities, suppliers, or technology partners verify the company?",
      answer:
        "Corporate registration details—including CIN U46900KL2026PTC100662, incorporation date (5 February 2026), PAN, TAN, and registered office address—are published in the Corporate Documentation & Trust section and can be independently verified on mca.gov.in.",
    },
    {
      question: "Are all Global Trade and Digital services currently active?",
      answer:
        "We explicitly distinguish operational capabilities from planned and in-development initiatives inside each division card. Applicable registrations such as GST and IEC will be published once verified and active.",
    },
    {
      question: "How does management update company info, partnerships, and enquiries?",
      answer:
        "Authorized management can open the Management Portal (/admin) to update company profile details, division descriptions, leadership profiles, verified partnerships, announcements, contact info, and review routed enquiries.",
    },
  ],
  lastUpdated: "2026-12-23",
};
