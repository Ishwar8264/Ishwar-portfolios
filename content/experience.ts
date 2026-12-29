import type { ExperienceData } from "@/types/portfolio";

/** Full-time software engineering employment history. */
export const experienceData: ExperienceData[] = [
  {
    kind: "job",
    company: "Riverhead Software Pvt. Ltd.",
    role: "Software Engineer",
    period: "Aug 2025 — Present",
    location: "Gurugram, Haryana, India",
    projectName: "Klakar & DiziVizi",
    projectUrl: "https://klakar.com/",
    current: true,
    summary:
      "Building and scaling production frontend applications for two live consumer platforms — Klakar and DiziVizi — collaborating across product, backend, and QA teams from initial architecture to production releases.",
    focusAreas: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "shadcn/ui",
      "Swagger UI",
      "RBAC & Auth",
      "Interactive Maps",
      "REST APIs",
    ],
    highlights: [
      "Engineered reusable UI component systems, dynamic multi-step forms, and shared modules across startup product surfaces.",
      "Implemented authentication workflows, protected routes, and role-based access control (RBAC) tested against Swagger UI contracts.",
      "Improved Core Web Vitals, keyboard accessibility, and technical SEO using Next.js Server Components and responsive layouts.",
      "Contributed to code reviews, feature planning, production debugging, and continuous release cycles.",
    ],
    productTracks: [
      {
        name: "Klakar",
        url: "https://klakar.com/",
        period: "Aug 2025 — Present",
        tagline:
          "Creator network platform for artist portfolios, gigs, events, jobs, marketplace products, and AI workflows.",
        highlights: [
          "Shipped core modules across profiles, events, jobs, products, and AI-assisted creator workflows.",
          "Built protected role-based dashboards and validated forms using Next.js, TypeScript, and Zustand.",
        ],
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "RBAC"],
      },
      {
        name: "DiziVizi",
        url: "https://dizivizi.com/",
        period: "Apr 2026 — Present",
        tagline:
          "Location-driven video discovery platform with interactive map exploration and geo-tagged video feeds.",
        highlights: [
          "Built synchronized map-and-feed video browsing, location search, and multi-criteria filtering.",
          "Optimized responsive playback layouts, crawlable metadata, and cross-device UX.",
        ],
        stack: ["Next.js", "React.js", "TypeScript", "Interactive Maps", "REST APIs"],
      },
    ],
  },
  {
    kind: "job",
    company: "Recon Aesthetics Private Limited",
    role: "Front End Developer",
    period: "Feb 2025 — Aug 2025",
    location: "Gurugram, Haryana, India",
    summary:
      "Developed and maintained responsive, high-performance web applications using React.js and Next.js, translating Figma design systems into reliable customer-facing interfaces.",
    focusAreas: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Figma",
      "REST APIs",
    ],
    highlights: [
      "Translated Figma designs into pixel-accurate, reusable React and Next.js components across desktop and mobile.",
      "Integrated RESTful backend APIs with structured loading, empty, and error boundaries for dynamic user flows.",
      "Partnered closely with UI/UX designers and QA teams to resolve layout regressions and refine usability.",
      "Refactored shared views and component hierarchies to cut duplication and improve load performance.",
    ],
  },
];
