export interface ServiceDetail {
  id: string;
  title: string;
  overview: string;
  benefits?: string[];
  process?: ProcessStep[];
  workflow?: string[];
  platforms?: string[];
  features?: string[];
  whyChoose?: string[] | string;
  journey?: ProcessStep[];
  strengths?: string[];
  impact?: string[];
  steps?: ProcessStep[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const serviceDetails: ServiceDetail[] = [
  {
    id: "custom-software-development",
    title: "Custom Software Development",
    overview:
      "We specialize in crafting distributed, multi-tenant, secure, and robust custom software tailored for businesses and individuals—helping you ship faster and smarter.",
    benefits: [
      "High Security: Built-in protections against advanced threats and data vulnerabilities.",
      "Uniqueness: Custom-built to match your exact goals and business workflows.",
      "Ongoing Maintenance: We're with you for the long haul—no time limits on updates or adjustments.",
      "Full Control: Own your product—no licensing fees, no restrictions.",
    ],
    process: [
      {
        step: "1",
        title: "Project Initiation",
        description: "Deep dive with stakeholders to understand needs",
      },
      {
        step: "2",
        title: "Business Analysis",
        description: "Define requirements and tech stack",
      },
      {
        step: "3",
        title: "Design Concept",
        description: "Validate look, feel, and UX direction",
      },
      {
        step: "4",
        title: "Implementation",
        description: "Build with precision and efficiency",
      },
      {
        step: "5",
        title: "Quality Assurance",
        description: "Rigorous testing and bug-fixing",
      },
      {
        step: "6",
        title: "Deployment",
        description: "Launch and support with performance monitoring",
      },
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    overview:
      "Trusted by startups and established businesses alike, we build fast, secure, and scalable web applications that connect B2B and B2C clients effectively.",
    features: [
      "Front-End Excellence: Responsive UIs that delight users and optimize costs.",
      "Back-End Reliability: Architected systems for seamless business operations.",
    ],
    workflow: [
      "Kick-off: Research, consultation, goal-setting",
      "Design: Architecture, wireframes, UI/UX prototypes",
      "Development: Coding and performance tuning",
      "Testing: QA, troubleshooting",
      "Deployment: Beta launch and go-live",
      "Evaluation: Analytics integration, performance reviews",
      "Maintenance: Ongoing support and optimizations",
    ],
  },
  {
    id: "mobile-app-design-development",
    title: "Mobile App Design & Development",
    overview:
      "From design to delivery, we cover the full app lifecycle—creating powerful experiences for Android, iOS, and cross-platform applications.",
    platforms: [
      "Android Apps: Custom, enterprise-grade with top-tier security and performance",
      "iOS Apps: Sleek, native, and future-ready—leveraging AR, Apple Pay, and more",
      "Flutter Apps: Fast-to-market, multi-platform apps (iOS, Android, web, desktop)",
    ],
    whyChoose: [
      "Rapid Development: Faster iteration with high fidelity UIs",
      "Native Performance: Smooth animations, platform-aware behavior",
      "Multi-Platform Support: Apps for mobile, web, and desktop from one codebase",
    ],
    process: [
      {
        step: "1",
        title: "Kick-off",
        description: "Research and requirement gathering",
      },
      {
        step: "2",
        title: "Design",
        description: "UX planning, wireframing, prototyping",
      },
      {
        step: "3",
        title: "Development",
        description: "Functional coding and optimization",
      },
      { step: "4", title: "Testing", description: "QA, bug fixes" },
      { step: "5", title: "Deployment", description: "Launch and go-live" },
      {
        step: "6",
        title: "Evaluation",
        description: "Analytics and feedback loops",
      },
      {
        step: "7",
        title: "Maintenance",
        description: "Comprehensive support post-launch",
      },
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI & UX Design",
    overview:
      "Enhance ROI through customer satisfaction, build brand loyalty with intuitive design, and save time and money by reducing rework and upgrades.",
    features: [
      "Web UI/UX Design – Engaging, brand-aligned experiences",
      "Software Interface Design – Clear, effective layouts for applications",
      "Graphic Design – Visuals that match your business identity",
      "Mobile UI/UX Design – Mobile-first designs that captivate users",
    ],
    process: [
      {
        step: "1",
        title: "Planning",
        description: "Concept ideation and timeline design",
      },
      {
        step: "2",
        title: "Research",
        description: "User insights, personas, interviews",
      },
      {
        step: "3",
        title: "Design",
        description: "Wireframing, prototyping, mockups",
      },
      {
        step: "4",
        title: "Implementation",
        description: "High-fidelity UI delivery",
      },
      {
        step: "5",
        title: "Optimization",
        description: "Audits and validation via data",
      },
      {
        step: "6",
        title: "Testing",
        description: "Usability testing, A/B testing, beta launch",
      },
    ],
  },
  {
    id: "software-consultancy",
    title: "Software Consultancy",
    overview:
      "Expert IT strategy and software advice to optimize your operations, infrastructure, and future-readiness.",
    features: [
      "Technology Audits: Spot inefficiencies, security risks, and low adoption",
      "Development Consulting: Requirements gathering, team augmentation, Agile coaching",
      "Architecture Redesign: Enhance scalability, cost-efficiency, and performance",
      "Modernization: Refactoring, re-platforming, cloud migrations",
    ],
    whyChoose:
      "We don't just implement tech—we focus on delivering outcomes you care about: growth, reliability, and peace of mind. From planning to post-deployment, our guidance ensures you aren't just solving problems—you're building for tomorrow.",
    journey: [
      {
        step: "1",
        title: "Discovery",
        description: "Understand your goals, tech landscape, and pain points",
      },
      {
        step: "2",
        title: "Assessment",
        description:
          "Evaluate current systems and opportunities for improvement",
      },
      {
        step: "3",
        title: "Solution Design",
        description: "Build tailored strategies that last",
      },
      {
        step: "4",
        title: "Follow-Up",
        description: "Ongoing support to keep things running smoothly",
      },
    ],
  },
  {
    id: "ecommerce-development",
    title: "E-Commerce Development",
    overview:
      "Tools, design, and strategy to launch and manage powerful online stores that scale—built for usability, speed, and revenue growth.",
    strengths: [
      "User-Friendly Layouts: Designed to enhance browsing and conversion",
      "Cross-Device Sales: Responsive sites that perform everywhere",
      "Seamless Navigation: Reduce cart abandonment with efficient flows",
      "Easy Management: Add products, content, and updates with ease—no code needed",
    ],
    impact: [
      "Boost growth, optimize operations, increase profits, and stay competitive—all through tailored e-commerce platforms.",
    ],
    steps: [
      {
        step: "1",
        title: "Kick-off Research",
        description: "Understand your market and goals",
      },
      {
        step: "2",
        title: "Design",
        description: "Create UX, wireframes, and system architecture",
      },
      {
        step: "3",
        title: "Development",
        description: "Build and optimize the store",
      },
      {
        step: "4",
        title: "Testing",
        description: "Quality checks and refinement",
      },
      {
        step: "5",
        title: "Deployment",
        description: "Launch in live environment",
      },
      {
        step: "6",
        title: "Evaluation",
        description: "Measure performance and analytics",
      },
      {
        step: "7",
        title: "Maintenance",
        description: "Monitor and support continuously",
      },
    ],
  },
  {
    id: "quality-assurance-testing",
    title: "Quality Assurance & Testing",
    overview:
      "At every step, our QA experts ensure your solutions are reliable, secure, and perform under pressure—so clients can trust delivery and use them with confidence.",
    benefits: [
      "Comprehensive Testing: From unit tests to end-to-end validation",
      "Security Audits: Identify and fix vulnerabilities before deployment",
      "Performance Testing: Ensure your solutions scale under load",
      "Continuous Monitoring: Ongoing quality assurance post-launch",
    ],
  },
];
