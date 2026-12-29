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
      "Next.js App Router",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "RBAC & Auth",
      "REST APIs",
    ],
    highlights: [
      "Engineered reusable UI component libraries, dynamic multi-step forms, and shared modules across startup product surfaces to accelerate feature delivery.",
      "Implemented authentication workflows, protected routes, and role-based access control (RBAC) connected to REST APIs verified via Swagger UI and Postman.",
      "Improved Core Web Vitals, accessibility, and technical SEO using Server Components, responsive layouts, and asset optimization.",
      "Participated actively in code reviews, feature planning, production debugging, and release cycles in a fast-moving engineering team.",
    ],
    productTracks: [
      {
        name: "Klakar",
        url: "https://klakar.com/",
        period: "Aug 2025 — Present",
        tagline:
          "Creative network platform for artist portfolios, events, jobs, products, and AI-powered workflows.",
        highlights: [
          "Shipped core modules across profiles, events, jobs, marketplace products, and AI-assisted creator flows.",
          "Built protected role-based dashboards and dynamic validated forms using Next.js, TypeScript, and Zustand.",
        ],
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "RBAC"],
      },
      {
        name: "DiziVizi",
        url: "https://dizivizi.com/",
        period: "Apr 2026 — Present",
        tagline:
          "Location-driven video discovery platform with interactive map exploration and geo-tagged feeds.",
        highlights: [
          "Built interactive map-based video browsing, location search, and multi-criteria filtering interfaces.",
          "Optimized responsive video listing layouts, SEO metadata, and cross-device playback UX.",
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
      "Developed and maintained responsive, high-performance web applications using React.js and Next.js, translating product designs into reliable customer-facing interfaces.",
    focusAreas: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Figma to Code",
      "REST API Integration",
      "Cross-Browser QA",
    ],
    highlights: [
      "Translated Figma design systems into pixel-accurate, reusable React and Next.js components with consistent responsive behavior across desktop and mobile.",
      "Integrated RESTful backend APIs with structured loading, empty, and error boundaries for dynamic user workflows.",
      "Partnered with UI/UX designers and QA engineers to resolve layout regressions, refine interaction usability, and maintain cross-browser compatibility.",
      "Refactored shared frontend views and component hierarchies to reduce duplication and improve page load performance.",
    ],
  },
];
