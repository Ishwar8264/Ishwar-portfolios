import type { SkillGroup } from "@/types/portfolio";

/**
 * 2027 Engineering Stack — 6 balanced, zero-duplication pillars aligned with
 * Ishwar's production Software Engineer profile across Klakar, DiziVizi & Nikharta Roop.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Core Frontend & Frameworks",
    description:
      "Server-first React 19 & Next.js App Router applications built with strict TypeScript.",
    items: [
      "Next.js App Router",
      "React 19",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "UI Systems, Motion & 3D Maps",
    description:
      "Accessible, theme-aware design systems, smooth micro-interactions, and Mapbox 3D canvases.",
    items: [
      "Tailwind CSS v4",
      "shadcn/ui",
      "Radix UI",
      "Base UI",
      "Motion",
      "Mapbox GL",
      "Figma",
    ],
  },
  {
    title: "State & Client Architecture",
    description:
      "Predictable client state stores, multi-step validated workflows, and accessible responsive UX.",
    items: [
      "Zustand",
      "Redux Toolkit",
      "MobX",
      "React Context",
      "WCAG / a11y",
      "Responsive UI",
    ],
  },
  {
    title: "Backend APIs & Databases",
    description:
      "Relational & document database schemas, REST API architecture, and typed client integrations.",
    items: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "REST APIs",
      "Axios",
    ],
  },
  {
    title: "Auth, Security & Payments",
    description:
      "Multi-device session auth, role-based access guards (RBAC), and online checkout systems.",
    items: [
      "Better Auth",
      "RBAC & Auth",
      "Payment System",
      "Protected Routes",
      "Session Security",
    ],
  },
  {
    title: "Performance, SEO & Tooling",
    description:
      "Core Web Vitals, search/AI discoverability, API contract testing, media CDN, and CI/CD.",
    items: [
      "Core Web Vitals",
      "SEO & JSON-LD",
      "Git",
      "GitHub Actions",
      "Swagger UI",
      "Postman",
      "Cloudinary",
      "Chrome DevTools",
    ],
  },
];
