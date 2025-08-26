export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
  features: string[];
  process?: string[];
  tools?: string;
  workflow?: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface MainProcessStep {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface WhyUsFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface ContactInfo {
  type: string;
  label: string;
  value: string;
  icon: string;
  link?: string;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  mission: string;
  vision: string;
  coreValues: string[];
  location: string;
  phone: string;
  email: string;
  website: string;
}

export const companyInfo: CompanyInfo = {
  name: "Hawi Software Solutions",
  tagline: "Making a Better Future Through Technology",
  description:
    "Empowering businesses with world-class custom software, web and mobile development, ecommerce, QA, and IT consultancy—rooted in integrity, innovation, and client-centric solutions.",
  mission:
    "We create software that solves real-world challenges with passion, commitment, and dedication—benefiting our clients, community, and the world.",
  vision:
    "To become a world-class provider of reliable, client-focused software and technology solutions.",
  coreValues: [
    "Honesty",
    "Accountability",
    "Wisdom",
    "Innovation",
    "Integrity",
  ],
  location: "Shoa Bakery Building #417, Adama, Ethiopia",
  phone: "+251 900 276 031",
  email: "info@hawisoftware.com",
  website: "https://hawisoftware.com",
};

export const services: Service[] = [
  {
    id: "custom-software",
    title: "Custom Software Development",
    description:
      "We design, build, and maintain secure, scalable, and multi-tenant software tailored to your needs. Full ownership and built-in security.",
    icon: "box",
    gradient: "from-cyan-500 to-violet-600",
    features: [
      "Highly secure and bespoke",
      "Full control, no licensing fees",
      "Ongoing support and adaptability",
    ],
    process: [
      "Project Initiation",
      "Business Analysis",
      "Design Concept",
      "Implementation",
      "QA & Testing",
      "Deployment & Support",
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    description:
      "From startups to enterprises, we build fast, secure, and maintainable web apps using modern front-end and back-end technologies.",
    icon: "globe",
    gradient: "from-emerald-500 to-cyan-600",
    features: [
      "Responsive, device-optimized UI",
      "Performance, usability, security",
    ],
    workflow:
      "Research → Design → Development → Testing → Launch → Review & Support",
  },
  {
    id: "mobile-ux",
    title: "Mobile & UI/UX Design",
    description:
      "Build intuitive, cross-platform mobile experiences with performance, security, and polish. We create accessible, delightful interfaces.",
    icon: "smartphone-nfc",
    gradient: "from-violet-500 to-fuchsia-600",
    features: ["Cross-platform excellence", "Accessibility-first design"],
  },
  {
    id: "ecommerce",
    title: "E-commerce Development",
    description:
      "Launch or optimize online stores from scratch—focused on growth, UX, and conversions across all devices.",
    icon: "shopping-cart",
    gradient: "from-fuchsia-500 to-rose-600",
    features: [
      "Responsive design, cross-device",
      "Seamless browse to checkout",
      "Easy product & content management",
    ],
    workflow:
      "Research → Design → Development → Testing → Launch → Monitoring & Maintenance",
  },
  {
    id: "qa-testing",
    title: "Quality Assurance & Testing",
    description:
      "Ensure your software is secure, reliable, and glitch-free—manual and automated testing.",
    icon: "beaker",
    gradient: "from-amber-500 to-orange-600",
    features: [
      "Functional",
      "Performance",
      "Usability",
      "Compatibility",
      "Regression",
      "Automation",
    ],
    tools: "Selenium, Appium, Jenkins",
    workflow:
      "Requirement Analysis → Test Planning → Test Cases → Environment → Execution → Report & Metrics → Closure",
  },
  {
    id: "consultancy",
    title: "Software Consultancy",
    description:
      "Make smarter IT decisions—guided by expert strategy, modernization, and architecture.",
    icon: "briefcase",
    gradient: "from-blue-500 to-indigo-600",
    features: [
      "Audits & assessments",
      "Modernization & cloud",
      "Architecture redesign",
      "Mentorship / augmentation",
    ],
    workflow: "Discovery → Assessment → Solution → Follow-up & Support",
  },
];

export const products: Product[] = [
  {
    id: "estudent",
    title: "Education Management System (Estudent)",
    description: "For primary, secondary, and higher education institutions.",
    icon: "graduation-cap",
    color: "text-cyan-300",
  },
  {
    id: "lms",
    title: "Learning Management System (LMS)",
    description: "Deliver engaging online courses with ease.",
    icon: "video",
    color: "text-emerald-300",
  },
  {
    id: "hrms",
    title: "Human Resource Management System",
    description: "Streamline staff and HR workflows.",
    icon: "credit-card",
    color: "text-violet-300",
  },
  {
    id: "rms",
    title: "Record Management Systems",
    description: "Organize and govern critical data effectively.",
    icon: "archive",
    color: "text-amber-300",
  },
  {
    id: "websites",
    title: "Business Websites",
    description: "Tailored sites for diverse needs and industries.",
    icon: "layout-dashboard",
    color: "text-rose-300",
  },
];

export const mainProcessSteps: MainProcessStep[] = [
  {
    id: "choose-service",
    title: "Choose a Service",
    description: "Select from our catalog.",
    icon: "list-checks",
    color: "text-cyan-300",
  },
  {
    id: "request-meeting",
    title: "Request a Meeting",
    description: "We clarify goals and scope.",
    icon: "calendar-clock",
    color: "text-emerald-300",
  },
  {
    id: "custom-plan",
    title: "Receive a Custom Plan",
    description: "Clear milestones and investment.",
    icon: "file-badge-2",
    color: "text-violet-300",
  },
  {
    id: "delivery",
    title: "We Make It Happen",
    description: "Build, test, launch, support.",
    icon: "rocket",
    color: "text-amber-300",
  },
];

export const whyUsFeatures: WhyUsFeature[] = [
  {
    id: "human-centric",
    title: "Human-Centric Innovation",
    description: "We bring passion and practical solutions together.",
    icon: "heart-handshake",
    color: "text-emerald-300",
  },
  {
    id: "transparency",
    title: "Process Transparency",
    description: "Stay informed from discovery to delivery.",
    icon: "scan-line",
    color: "text-cyan-300",
  },
  {
    id: "tailored",
    title: "Tailored Solutions",
    description: "Your needs drive our design.",
    icon: "ferris-wheel",
    color: "text-violet-300",
  },
  {
    id: "qa-support",
    title: "Reliable QA & Support",
    description: "Performance secured via thorough testing and maintenance.",
    icon: "shield-check",
    color: "text-amber-300",
  },
  {
    id: "guidance",
    title: "Strategic Guidance",
    description: "Beyond delivery, we consult for long-term success.",
    icon: "compass",
    color: "text-rose-300",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "fintech",
    title: "FinTech Platform",
    description: "Scalable, secure transactions at volume.",
    icon: "folder-open",
    color: "text-cyan-300",
  },
  {
    id: "govtech",
    title: "GovTech Records",
    description: "Reliable, compliant record systems.",
    icon: "building-2",
    color: "text-emerald-300",
  },
  {
    id: "education",
    title: "Education Suite",
    description: "End-to-end LMS + Estudent rollout.",
    icon: "school",
    color: "text-violet-300",
  },
];

export const contactInfo: ContactInfo[] = [
  {
    type: "location",
    label: "Head Office",
    value: "Shoa Bakery Building #417, Adama, Ethiopia",
    icon: "map-pin",
  },
  {
    type: "phone",
    label: "Phone",
    value: "+251 900 276 031",
    icon: "phone",
  },
  {
    type: "email",
    label: "Email",
    value: "info@hawisoftware.com",
    icon: "mail",
  },
  {
    type: "website",
    label: "Website",
    value: "hawisoftware.com",
    icon: "globe-2",
  },
];

export const serviceOptions = [
  "Custom Software",
  "Web Development",
  "Mobile & UI/UX",
  "E-commerce",
  "QA & Testing",
  "Software Consultancy",
  "Other",
];
