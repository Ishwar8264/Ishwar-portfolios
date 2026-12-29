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
  {
    slug: "dizivizi",
    tier: "flagship",
    title: "DiziVizi",
    subtitle: "Geo + Time Tagged World Video Map, 3D Mapbox Explorer & Social Feed",
    role: "Software Engineer",
    period: "Apr 2026 — Present",
    company: "Riverhead Software Pvt. Ltd.",
    description:
      "Production frontend for a global geo- and time-tagged video discovery platform (1.1M+ tagged videos across 195 countries) turning public videos into an interactive 3D world map with historical timeline filtering and creator feeds.",
    metrics: [
      { value: "1.1M+", label: "Geo-Tagged Videos" },
      { value: "195", label: "Countries Explored" },
      { value: "3.3K+", label: "YouTube Channels" },
    ],
    highlights: [
      "Engineered the split-screen Mapbox GL explorer with 3D pitch controls, custom video thumbnail markers, and synchronized list/grid feeds.",
      "Built interactive geo-pin video preview popovers, location autocomplete search, and the 1926–2026 historical timeline range explorer.",
      "Shipped authenticated social feeds with audience post creation, grouped multi-video channel updates, and real-time notifications.",
      "Developed the 9-tab creator hub (Videos, Requests, Playlists, Channels, My Maps) with multi-criteria date, category, and keyword filtering.",
    ],
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Mapbox GL",
      "Zustand",
      "shadcn/ui",
      "RBAC & Auth",
      "REST APIs",
    ],
    liveUrl: "https://dizivizi.com/",
    imageSrc: "/images/projects/dizivizi/01-platform-hero.webp",
    imageAlt: "DiziVizi interactive geo and time tagged world video map landing hero",
    gallery: [
      {
        src: "/images/projects/dizivizi/01-platform-hero.webp",
        alt: "DiziVizi landing hero with 1.1M+ geo-tagged videos and 1926-2026 timeline",
        label: "Platform Hero",
        title: "Global Landing Hero & 1926–2026 Timeline Explorer",
        caption:
          "Public discovery entry showcasing 1,101,852+ geo-tagged videos across 195 countries, instant city quick-jumps (Mumbai, London, SF, Paris), and the 100-year historical timeline slider.",
      },
      {
        src: "/images/projects/dizivizi/02-interactive-map-explore.webp",
        alt: "DiziVizi interactive dark Mapbox 3D explorer and split video directory",
        label: "3D Map Explore",
        title: "Synchronized Mapbox GL Explorer & Split Video Feed",
        caption:
          "Resizable split workspace pairing an interactive dark Mapbox canvas (3D controls, location search, custom thumbnail pins, and + Add video) with a live List/Grid video directory.",
      },
      {
        src: "/images/projects/dizivizi/03-map-marker-preview.webp",
        alt: "DiziVizi in-map geo-pin video preview popover and user menu",
        label: "Map Pin Card",
        title: "Interactive Geo-Pin Video Popover & Map Navigation",
        caption:
          "In-map rich video preview popover triggered directly from geo-coordinate thumbnail pins with channel attribution, recording date, playback trigger, and quick My Maps controls.",
      },
      {
        src: "/images/projects/dizivizi/04-social-activity-feed.webp",
        alt: "DiziVizi authenticated creator social feed and post composer",
        label: "Social Feed",
        title: "Creator Activity Stream, Audience Composer & Notifications",
        caption:
          "Authenticated Home stream featuring an audience post composer, live unread notification counters, grouped channel video drops, and Like/Comment/Share interactions.",
      },
      {
        src: "/images/projects/dizivizi/05-member-videos-library.webp",
        alt: "DiziVizi 9-tab creator hub and multi-filter video library",
        label: "Creator Hub",
        title: "9-Tab Member Video Library & Multi-Criteria Filtering",
        caption:
          "Comprehensive member workspace across Videos, Requests, Playlists, Channels, and My Maps with keyword search, recording-date sort, category, and date-range filters.",
      },
    ],
    status: "Live Production",
    caseStudy: {
      overview:
        "DiziVizi maps over 1.1 million public videos by geographic coordinates and recording date so anyone can explore cities, neighborhoods, and historical moments from 1926 to today.",
      challenge:
        "Synchronizing dense interactive Mapbox GL video pin clusters with resizable list/grid feeds, timeline range filters, and rich media cards while keeping panning and search responsive.",
      architecture: [
        "Next.js App Router pairing SEO-friendly public city/video discovery routes with client-side Mapbox GL 3D canvases and split-pane explorers.",
        "Shared state coordination across map bounds, keyword queries, category/date filters, and active marker popovers.",
        "Modular 9-tab creator workspace supporting playlists, video requests, custom maps, and social engagement streams.",
      ],
      impact: [
        "Serving discovery across 1,101,852+ geo-tagged videos, 3,300+ YouTube channels, and 195 countries.",
        "Delivered responsive map-to-feed exploration, social activity streams, and multi-filter member libraries in live production.",
      ],
    },
  },
  {
    slug: "nikharta-roop",
    tier: "flagship",
    title: "Nikharta Roop",
    subtitle:
      "Full-Stack Salon Booking, Beauty E-Commerce, Admin Studio CMS & Payment Platform",
    role: "Software Engineer",
    period: "2026 — Present",
    company: "End-to-End Product, Backend & DB Architecture",
    description:
      "Solo-designed and engineered the entire full-stack platform from scratch — product UI/UX, relational database schema, backend APIs, Better Auth security, online payment checkout, live specialist slot booking for Darbhanga, Bihar, pan-India beauty retail shop, and Admin Studio CMS.",
    metrics: [
      { value: "End-to-End", label: "Product, API & DB Design" },
      { value: "Better Auth", label: "RBAC & Device Sessions" },
      { value: "Payments", label: "UPI, Cards & Retail Orders" },
    ],
    highlights: [
      "Designed the product UI/UX, relational database schema, and backend APIs powering live time-slot salon bookings and pan-India beauty e-commerce.",
      "Implemented Better Auth with role-based access control (Admin & Verified roles), active device/session tracking, and password security.",
      "Engineered the payment & checkout system supporting UPI, Cards, NetBanking, and Pay-at-Salon alongside Shopping Bag and Order workflows.",
      "Built the Light/Dark/System storefront, vertical Reels & Cloudinary gallery, and Admin Studio CMS with ⌘K quick jump and SEO blog publishing.",
    ],
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
      "Database & APIs",
      "Payment System",
      "Cloudinary",
      "shadcn/ui",
    ],
    liveUrl: "https://nikhartaroop.com/",
    imageSrc: "/images/projects/nikharta-roop/01-storefront-booking-hero.webp",
    imageAlt:
      "Nikharta Roop luxury salon booking and beauty e-commerce storefront hero",
    gallery: [
      {
        src: "/images/projects/nikharta-roop/01-storefront-booking-hero.webp",
        alt: "Nikharta Roop storefront hero with live salon time-slot booking and retail shop",
        label: "Booking Hero",
        title: "Editorial Storefront, Live Time-Slots & Retail Entry",
        caption:
          "Custom-designed landing experience ('Elevated salon rituals, crafted for your calm') with 3-step live specialist slot booking, retail shop entry, and portfolio highlights.",
      },
      {
        src: "/images/projects/nikharta-roop/02-reels-videos-dark-theme.webp",
        alt: "Nikharta Roop dark theme vertical bridal reels and user account menu",
        label: "Reels & Theme",
        title: "Vertical Salon Reels, Category Filters & Light/Dark/System Menu",
        caption:
          "Dark-mode bridal & transformation reels experience with category filters and authenticated user drawer featuring Admin Console access and Light/Dark/System appearance controls.",
      },
      {
        src: "/images/projects/nikharta-roop/03-admin-studio-blog-cms.webp",
        alt: "Nikharta Roop Admin Studio CMS with Command-K quick jump and SEO blog publishing",
        label: "Admin CMS",
        title: "Admin Studio CMS, ⌘K Quick Jump & SEO Blog Publisher",
        caption:
          "Custom back-office Admin Studio with ⌘K quick jump, category/status filters, one-click Live Publish toggles, featured badges, and guides linked to bookable services.",
      },
      {
        src: "/images/projects/nikharta-roop/04-better-auth-account-security.webp",
        alt: "Nikharta Roop Better Auth account dashboard with RBAC badges and device management",
        label: "Better Auth",
        title: "Better Auth Account Hub, RBAC Badges & Device Sessions",
        caption:
          "Authenticated customer & Admin workspace tracking Bookings, Orders, Reviews, Shopping Bag, private account details, active Devices & Sign-in sessions, and password settings.",
      },
      {
        src: "/images/projects/nikharta-roop/05-transformation-gallery.webp",
        alt: "Nikharta Roop filterable salon work and bridal transformation gallery",
        label: "Work Gallery",
        title: "Filterable Bridal & Salon Transformation Media Gallery",
        caption:
          "Cloudinary-backed portfolio gallery with keyword search, Salon Work / Before & After taxonomy filters, sorting controls, and fullscreen lightbox previews.",
      },
    ],
    status: "Live Production",
    caseStudy: {
      overview:
        "Nikharta Roop unifies live specialist salon appointment booking in Darbhanga, Bihar (serving Mithila & Bihar clients), pan-India beauty product e-commerce, vertical video reels, and a custom back-office Admin Studio CMS into one production platform.",
      challenge:
        "Architecting a cohesive full-stack system solo — spanning customer storefront UX, real-time appointment slot availability, multi-method Indian payments, secure multi-device authentication, and self-serve admin publishing.",
      architecture: [
        "End-to-end relational database schema and typed backend API layer supporting bookings, retail inventory, orders, reviews, and editorial blog content.",
        "Better Auth integration providing multi-device session visibility, password management, and strict Admin Studio RBAC guards.",
        "Payment checkout pipeline supporting UPI, Cards, NetBanking, and Pay-at-Salon, paired with Cloudinary media delivery and Schema.org BeautySalon JSON-LD.",
      ],
      impact: [
        "100% solo-architected and shipped across product design, frontend, backend APIs, database schema, auth, and payments.",
        "Live in production serving online salon appointment bookings, beauty retail orders, and SEO editorial publishing.",
      ],
    },
  },
];
