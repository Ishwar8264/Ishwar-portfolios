import type { ProjectData } from "@/types/portfolio";

export const featuredProjects: ProjectData[] = [
  {
    slug: "klakar",
    tier: "flagship",
    title: "Klakar",
    subtitle: "Professional Creator Network, AI Discovery, Custom Themes & Messaging",
    role: "Software Engineer",
    period: "Aug 2025 — Present",
    company: "Riverhead Software Pvt. Ltd.",
    description:
      "Production frontend architecture for a live creator network (1,060+ profiles across 42+ countries) where artists build customizable portfolios, get AI profile reviews, discover opportunities, and collaborate via real-time messaging.",
    metrics: [
      { value: "1,060+", label: "Live Creator Profiles" },
      { value: "42+", label: "Countries Reached" },
      { value: "7+", label: "AI & Creator Modules" },
    ],
    highlights: [
      "Built authenticated creator profiles with live theme switching ('Own Theme' & 'Midnight'), AI Review, and media tabs.",
      "Engineered the AI-powered Profiles directory with natural-language search, multi-filter controls, and grid/list views.",
      "Shipped the real-time Messaging & Enquiry inbox with conversation filters, embedded media shares, and AI assist.",
      "Implemented protected routes, role-based access control (RBAC), and typed Zustand state over REST APIs.",
    ],
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "shadcn/ui",
      "Swagger UI",
      "RBAC & Auth",
      "REST APIs",
    ],
    liveUrl: "https://klakar.com/",
    imageSrc: "/images/projects/klakar/01-platform-hero.webp",
    imageAlt: "Klakar professional network for artists landing interface",
    gallery: [
      {
        src: "/images/projects/klakar/01-platform-hero.webp",
        alt: "Klakar landing hero and global platform navigation",
        label: "Platform Hero",
        title: "Platform Landing & Creator Ecosystem",
        caption:
          "Hero experience highlighting 1,000+ live profiles across 42+ countries, 7 AI tools, and unified navigation across Profiles, Services, Products, Classes, and Opportunities.",
      },
      {
        src: "/images/projects/klakar/02-profiles-discovery.webp",
        alt: "Klakar AI-powered creator profiles directory and search filters",
        label: "AI Discovery",
        title: "AI-Powered Profiles Directory & Filtering",
        caption:
          "Natural-language search ('wedding photographers in Goa'), multi-filter controls, grid/list toggle, and instant Follow actions across 1,061+ live creator cards.",
      },
      {
        src: "/images/projects/klakar/03-creator-dashboard.webp",
        alt: "Klakar authenticated creator profile with AI Review and Own Theme",
        label: "Creator Profile",
        title: "Creator Workspace, AI Review & Category Management",
        caption:
          "Authenticated creator profile (@ishwar-sahani) featuring one-click AI Review, custom theme controls, Portfolio/Media/Posts/Activity tabs, and creative taxonomy management.",
      },
      {
        src: "/images/projects/klakar/04-custom-themes-portfolio.webp",
        alt: "Klakar Midnight theme profile with structured experience timeline",
        label: "Custom Themes",
        title: "Dynamic 'Midnight' Theme & Experience Modules",
        caption:
          "Live user-customizable Midnight palette rendering structured work experience cards, social proof counters, and multi-discipline art categories.",
      },
      {
        src: "/images/projects/klakar/05-realtime-messaging.webp",
        alt: "Klakar real-time messaging and enquiry chat inbox",
        label: "Messaging Inbox",
        title: "Real-Time Messaging, Enquiries & Rich Media Shares",
        caption:
          "Full chat workspace with All/Enquiry/Unread/Personal/Group filters, conversation search, rich embedded post & media cards, and AI-assisted message input.",
      },
    ],
    status: "Live Production",
    caseStudy: {
      overview:
        "Klakar unifies creator portfolios, AI discovery, gigs, classes, marketplace products, and direct enquiry messaging into one platform for working artists worldwide.",
      challenge:
        "Supporting customizable creator profile themes, AI-assisted search across 1,000+ profiles, and rich media messaging without compromising mobile responsiveness or SEO.",
      architecture: [
        "Next.js App Router separating crawlable public creator profiles (Server Components) from interactive theme editors and chat workspaces (Client Islands).",
        "Predictable client state with Zustand paired with typed REST API layers verified against Swagger UI contracts.",
        "Accessible, theme-aware UI primitives built on shadcn/ui, Radix/Base UI, and Tailwind CSS.",
      ],
      impact: [
        "Powering 1,060+ live creator profiles across 42+ countries in active production.",
        "Shipped 5+ core product surfaces end-to-end from Figma design to production release.",
      ],
    },
  },
];
