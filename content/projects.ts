import type { ProjectData } from "@/types/portfolio";

export const featuredProjects: ProjectData[] = [
  {
    slug: "klakar",
    tier: "flagship",
    title: "Klakar",
    subtitle: "Creator Network, Portfolios, Gigs & AI Workflows",
    role: "Software Engineer",
    period: "Aug 2025 — Present",
    company: "Riverhead Software Pvt. Ltd.",
    description:
      "Production frontend architecture for an artist-focused network where creators showcase portfolios, discover jobs and events, list products, and run AI-assisted workflows.",
    highlights: [
      "Architected reusable shadcn/ui + Tailwind modules across profiles, events, jobs, and creator storefronts.",
      "Implemented JWT/session authentication, protected routes, and role-based access control (RBAC) with Zustand state.",
      "Tuned Next.js App Router rendering, SEO metadata, and image pipelines for strong Core Web Vitals.",
    ],
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "shadcn/ui",
      "RBAC Auth",
    ],
    liveUrl: "https://klakar.com/",
    imageSrc: "/images/projects/klakar.webp",
    imageAlt: "Klakar artist network platform interface screenshot",
    status: "Live Production",
    caseStudy: {
      overview:
        "Klakar unifies portfolios, creative gigs, events, classes, and AI productivity tools into one platform for working artists and creative teams.",
      challenge:
        "Supporting multiple user roles (artists, recruiters, organizers) across rich media portfolios and multi-step forms without sacrificing mobile speed or SEO discoverability.",
      architecture: [
        "Next.js App Router architecture separating SEO-critical public creator profiles (Server Components) from interactive dashboard editors (Client Islands).",
        "Centralized client state with Zustand paired with typed REST API clients tested against Swagger UI contracts.",
        "Role-based route guards and permission-aware UI primitives built on Radix UI / shadcn/ui and Tailwind CSS.",
      ],
      impact: [
        "Delivered cohesive UI modules across 5+ core product verticals from initial build through continuous production releases.",
        "Reduced form and modal code duplication by standardizing shared field, validation, and dialog primitives.",
        "Maintained fast first-load performance and crawlable public profile metadata for organic creator discovery.",
      ],
    },
  },
  {
    slug: "dizivizi",
    tier: "flagship",
    title: "DiziVizi",
    subtitle: "Map-Driven Location Video Discovery Platform",
    role: "Software Engineer",
    period: "Apr 2026 — Present",
    company: "Riverhead Software Pvt. Ltd.",
    description:
      "Interactive map-based web platform where users explore, filter, and watch geo-tagged videos pinned to real-world places across desktop and mobile.",
    highlights: [
      "Built synchronized map-and-feed discovery flows with location search, category filtering, and pin clustering UX.",
      "Engineered responsive video cards, modal/inline player states, and resilient API loading boundaries in TypeScript.",
      "Optimized layout stability (CLS), keyboard accessibility, and crawlable location discovery metadata.",
    ],
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Interactive Maps",
      "REST APIs",
    ],
    liveUrl: "https://dizivizi.com/",
    imageSrc: "/images/projects/dizivizi.webp",
    imageAlt: "DiziVizi map-based video discovery platform preview",
    status: "Live Production",
    caseStudy: {
      overview:
        "DiziVizi connects short-form and regional video storytelling to real-world geography so users can explore places visually before visiting.",
      challenge:
        "Coordinating interactive map viewports, location search queries, and video feed playback smoothly across constrained mobile viewports as well as desktop split-views.",
      architecture: [
        "Typed Next.js + React component architecture synchronizing map bounds, active pin state, and paginated video feeds.",
        "Responsive split-pane desktop layout adapting cleanly to touch-friendly bottom-sheet and card flows on mobile.",
        "Structured REST API integration layer handling geo-search, filtering, and graceful empty/error states.",
      ],
      impact: [
        "Shipped responsive location discovery and video playback experiences supporting continuous production releases.",
        "Improved cross-device usability and Core Web Vitals through lazy media boundaries and zero-shift card skeletons.",
      ],
    },
  },
  {
    slug: "sandhee",
    tier: "client",
    title: "Sandhee",
    subtitle: "Modern Brand Website & Product Showcase",
    role: "Frontend Developer",
    period: "Client Delivery",
    description:
      "Fast, responsive React + Tailwind CSS brand storefront featuring clean product presentation, smooth interaction polish, and mobile-first layout execution.",
    highlights: [
      "Built reusable product showcase sections and responsive navigation with React, Vite, and Tailwind CSS.",
      "Focused on visual hierarchy, fast asset loading, and cross-browser polish.",
    ],
    stack: ["React.js", "Vite", "Tailwind CSS", "Responsive UI"],
    liveUrl: "https://sandhee.com/",
    imageSrc: "/images/projects/sandhee.webp",
    imageAlt: "Sandhee brand website screenshot",
    status: "Client Project",
  },
  {
    slug: "learning-network",
    tier: "client",
    title: "Learning Network",
    subtitle: "Authenticated Learning & Task Workflow Portal",
    role: "Frontend Developer",
    period: "Client Delivery",
    description:
      "Production web portal for structured learning modules and task workflows with user authentication, responsive dashboards, and accessible content layouts.",
    highlights: [
      "Delivered authenticated task tracking and course module views across desktop, tablet, and mobile breakpoints.",
      "Structured semantic HTML/CSS/JS views for clarity and low-bandwidth reliability.",
    ],
    stack: ["JavaScript", "HTML5", "CSS3", "Bootstrap", "Auth Flows"],
    liveUrl: "https://learningnetwork.ictforag.com/",
    imageSrc: "/images/projects/learning-network.webp",
    imageAlt: "Learning Network platform screenshot",
    status: "Client Project",
  },
];
