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
    tagline: "Education · Global Trade · Digital",
    heroEyebrow: "India — Poland · International Group",
    heroTitle: "Building",
    heroAccent: "Across Borders.",
    heroSubtitle:
      "An international business group uniting Education, Global Trade, and Digital Solutions under one roof.",
    introduction:
      "FEREX Ventures connects international education pathways, cross-border commerce, and digital systems under a single corporate group—linking India with Poland and broader European markets.",
    background:
      "Formally established in Kerala, India in February 2026, the group brings structured governance and transparent execution to universities, commercial partners, students, and clients.",
    whyEstablished:
      "International opportunities often fragment across disconnected advisors and manual processes. FEREX Ventures brings them together under one accountable group.",
    businessModel:
      "Three specialized divisions operate with dedicated workflows while sharing group governance, international networks, and technology systems built internally.",
    indiaPolandSummary:
      "India serves as our corporate and talent base. Poland anchors our European focus—starting with education pathways and expanding thoughtfully into trade and digital collaboration.",
    growthAmbitions:
      "Measured, sustainable expansion driven by verified agreements, regulatory readiness, and phased entry into international corridors.",
    vision:
      "To be a trusted international group recognized for transparent governance, disciplined execution, and enduring partnerships between India and Europe.",
    mission:
      "To simplify global education, enable structured trade, and build practical digital platforms grounded in clarity and long-term value.",
    businessPhilosophy:
      "Understand deeply. Communicate clearly. Document every step. Build relationships that last.",
    internationalOrientation:
      "Every division is designed to work across borders—aligning academic standards, trade documentation, and modern digital platforms.",
    coreValues: [
      {
        title: "Integrity",
        description: "Accurate information, honest capability labels, and clear accountability.",
      },
      {
        title: "Governance",
        description: "Formal corporate structure and documented processes across every vertical.",
      },
      {
        title: "Global Fluency",
        description: "Practical operational alignment between India, Poland, and Europe.",
      },
      {
        title: "Unity",
        description: "Three focused businesses operating as one cohesive group.",
      },
      {
        title: "Clarity",
        description: "Transparent milestones replacing ad-hoc guesswork.",
      },
      {
        title: "Technology",
        description: "Digital platforms that make cross-border collaboration effortless.",
      },
    ],
    objectives: [
      "Grow FEREX Education as a trusted pathway to Poland and European universities.",
      "Develop structured, compliant cross-border trade under FEREX Global Trade.",
      "Deliver practical software and automation through FEREX Digital.",
      "Build verified institutional, commercial, and technology partnerships.",
    ],
    growthStrategy: [
      {
        phase: "01",
        title: "Foundation",
        description: "Strengthen governance and scale FEREX Education with student portal workflows.",
      },
      {
        phase: "02",
        title: "Expansion",
        description: "Activate trade registrations, supplier networks, and India–Poland ties.",
      },
      {
        phase: "03",
        title: "Integration",
        description: "Expand digital platforms linking students, trade partners, and institutions.",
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
      gstStatus: "To be published upon verification",
      iecStatus: "To be published upon verification",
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
      verticalLabel: "International Education",
      tagline: "Guided study pathways to Poland & Europe.",
      overview:
        "Our international education consultancy guiding students from program selection and applications through visa documentation and arrival support.",
      groupRole:
        "Builds the group's people-to-people bridge between India and Europe.",
      statusLabel: "Active",
      officialUrl: "https://ferexeducation.com/",
      officialUrlLabel: "ferexeducation.com",
      portalNote:
        "Applicants receive organized milestone tracking, document checklists, and advisory support through the FEREX Student Portal.",
      ctaLabel: "Education Enquiries",
      services: [
        { id: "edu-1", label: "International education consultancy", status: "active" },
        { id: "edu-2", label: "Study-abroad guidance", status: "active" },
        { id: "edu-3", label: "University & course selection", status: "active" },
        { id: "edu-4", label: "Student application support", status: "active" },
        { id: "edu-5", label: "Documentation & visa guidance", status: "active" },
        { id: "edu-6", label: "Pre-departure & post-arrival support", status: "active" },
        { id: "edu-7", label: "FEREX Student Portal tracking", status: "active" },
        { id: "edu-8", label: "Document legalization guidance", status: "active" },
      ],
    },
    {
      id: "trade",
      number: "02",
      name: "FEREX Global Trade",
      shortName: "Global Trade",
      verticalLabel: "International Trade",
      tagline: "Cross-border sourcing & commercial coordination.",
      overview:
        "Our international trade vertical developing structured import-export relationships between Indian and global suppliers and buyers.",
      groupRole:
        "Extends the group's international corridor into structured B2B commerce.",
      statusLabel: "Developing",
      ctaLabel: "Trade Enquiries",
      currentHighlights: [
        "Requirement intake & opportunity scoping",
        "Supplier & buyer network development",
        "Trade feasibility & documentation planning",
      ],
      plannedHighlights: [
        "Full import & export execution as applicable registrations activate",
        "Expanded India–Poland sourcing corridors",
        "End-to-end shipment & customs coordination",
      ],
      processSteps: ["Enquiry", "Scoping", "Documentation", "Coordination", "Delivery"],
      services: [
        { id: "trd-1", label: "International import & export", status: "planned" },
        { id: "trd-2", label: "Global sourcing", status: "active" },
        { id: "trd-3", label: "Supplier & buyer relationships", status: "active" },
        { id: "trd-4", label: "Trading opportunity scoping", status: "active" },
        { id: "trd-5", label: "Cross-border commercial activities", status: "planned" },
        { id: "trd-6", label: "Import / export coordination", status: "planned" },
      ],
    },
    {
      id: "digital",
      number: "03",
      name: "FEREX Digital",
      shortName: "Digital",
      verticalLabel: "Technology & Innovation",
      tagline: "Software platforms, web engineering & automation.",
      overview:
        "Our technology vertical building digital products, web platforms, and workflow automation for the group and partner organizations.",
      groupRole:
        "Powers the group's digital backbone, portals, and modern client systems.",
      statusLabel: "Active & Expanding",
      ctaLabel: "Digital Enquiries",
      currentHighlights: [
        "Corporate websites & web applications",
        "Operational & student workflow portals",
        "UI/UX design & process automation",
      ],
      plannedHighlights: [
        "Custom mobile apps & analytics suites",
        "Trade documentation & partner portals",
        "Expanded enterprise transformation engagements",
      ],
      services: [
        { id: "dig-1", label: "Software development", status: "active" },
        { id: "dig-2", label: "Digital products & platforms", status: "active" },
        { id: "dig-3", label: "Web & application development", status: "active" },
        { id: "dig-4", label: "Business automation", status: "active" },
        { id: "dig-5", label: "Custom mobile applications", status: "in-development" },
        { id: "dig-6", label: "Digital transformation suites", status: "in-development" },
        { id: "dig-7", label: "Partner management portals", status: "in-development" },
        { id: "dig-8", label: "Technology solutions & integration", status: "active" },
      ],
    },
  ],
  presenceTiers: [
    {
      id: "registered",
      number: "01",
      label: "Registered Location",
      badge: "Verified",
      summary: "Official corporate seat in India.",
      locations: [
        {
          region: "Kerala, India",
          detail: "Kothamangalam, Ernakulam – 686691",
          status: "Registered Office",
        },
      ],
    },
    {
      id: "operational",
      number: "02",
      label: "Operational Base",
      badge: "Active",
      summary: "Where day-to-day activities are coordinated.",
      locations: [
        {
          region: "India (Kerala)",
          detail: "Administration, education advisory, digital work, and trade scoping.",
          status: "Active Base",
        },
      ],
    },
    {
      id: "served",
      number: "03",
      label: "Markets Served",
      badge: "Current",
      summary: "Regions connected through active programs and enquiries.",
      locations: [
        {
          region: "India",
          detail: "Students, families, and digital or commercial enquiries.",
          status: "Active",
        },
        {
          region: "Poland & Europe",
          detail: "International education pathways via ferexeducation.com.",
          status: "Education",
        },
      ],
    },
    {
      id: "planned",
      number: "04",
      label: "Planned Markets",
      badge: "Future",
      summary: "Target markets — not yet existing offices.",
      locations: [
        {
          region: "Poland (Local Presence)",
          detail: "Planned liaison and bilateral trade expansion.",
          status: "Planned",
        },
        {
          region: "Broader EU & Global",
          detail: "Phased sourcing, buyer, and technology corridors.",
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
      division: "Board of Directors",
      bio: "Leading corporate strategy, group direction, and international orientation across FEREX Education, Global Trade, and Digital.",
      expertise: ["Strategy", "Governance", "Europe Focus"],
      verifiedSource: "Official Corporate Record",
    },
    {
      id: "dir-manoj",
      name: "Manoj Kanjiravila Nadarajan",
      role: "Director",
      division: "Board of Directors",
      bio: "Supporting board oversight, corporate operations, and long-term business development.",
      expertise: ["Oversight", "Operations", "Development"],
      verifiedSource: "Official Corporate Record",
    },
    {
      id: "head-divisions",
      name: "Division Leadership",
      role: "Education · Trade · Digital",
      division: "Management Team",
      bio: "Dedicated vertical leads appointed as each division scales. Approved biographies and portraits are published upon appointment.",
      expertise: ["Education", "Global Trade", "Digital"],
      verifiedSource: "Upcoming Appointments",
      isPlaceholder: true,
    },
  ],
  partners: [],
  news: [
    {
      id: "news-incorp",
      date: "5 Feb 2026",
      category: "Group",
      title: "FEREX Ventures Formally Established in India",
      summary:
        "Incorporated in Kerala to unify education advisory, global trade, and digital solutions under one corporate structure.",
      verified: true,
    },
    {
      id: "news-edu-portal",
      date: "2026",
      category: "Education",
      title: "FEREX Education Live at ferexeducation.com",
      summary:
        "Serving prospective students targeting Poland and Europe with structured guidance and the FEREX Student Portal.",
      verified: true,
    },
    {
      id: "news-digital-profile",
      date: "2026",
      category: "Digital",
      title: "Refreshed Corporate Portal Launched",
      summary:
        "Presenting our three verticals, India–Poland focus, and direct enquiry routing for partners and institutions.",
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
    officeHours: "Monday – Saturday · IST",
    websiteUrl: "https://www.ferexventures.com/",
    educationWebsiteUrl: "https://ferexeducation.com/",
    registeredOffice:
      "12/640, Thachukuzhi, Companipady Road, Nellikuzhy, Kothamangalam, Ernakulam – 686691, Kerala, India",
    polandNote: "International focus market — no registered branch address published.",
    contactNote: "Use the form to route your enquiry directly to the right team.",
  },
  faqs: [
    {
      question: "What does FEREX Ventures do?",
      answer:
        "FEREX Ventures is a diversified group uniting three divisions: FEREX Education (study-abroad consultancy), FEREX Global Trade (import/export & sourcing), and FEREX Digital (software, web platforms & automation).",
    },
    {
      question: "Where can I explore FEREX Education?",
      answer:
        "Visit https://ferexeducation.com/ for international study pathways, admissions support, and access to the FEREX Student Portal.",
    },
    {
      question: "Do you have an office in Poland?",
      answer:
        "Our registered office is in Kerala, India. Poland is our key European corridor and a planned future expansion market, not currently a registered branch office.",
    },
    {
      question: "Are all trade and digital services active today?",
      answer:
        "We clearly label what is active today versus what is in development or planned inside each division section.",
    },
    {
      question: "Where are the official company details?",
      answer:
        "Full verified corporate details—including CIN, PAN, TAN, incorporation date, and registered address—are available in the Corporate Details section above the footer.",
    },
  ],
  lastUpdated: "2026-12-26",
};
