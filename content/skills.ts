import type { SkillGroup } from "@/types/portfolio";

/**
 * 2027 Engineering Stack — zero-duplication groups aligned with
 * Ishwar's production Software Engineer profile.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Core Frontend",
    description: "Modern React & Next.js application engineering with strict TypeScript.",
    items: [
      "Next.js (App Router)",
      "React.js (React 19)",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "State & Component Architecture",
    description: "Predictable client state and scalable, reusable module design.",
    items: [
      "Zustand",
      "Redux Toolkit",
      "MobX",
      "React Context API",
      "Reusable UI Systems",
      "Dynamic Form Workflows",
    ],
  },
  {
    title: "UI Systems, Styling & a11y",
    description: "Accessible, theme-aware design systems translated cleanly from Figma.",
    items: [
      "Tailwind CSS v4",
      "shadcn/ui",
      "Radix UI / Base UI",
      "Responsive Web Design",
      "Accessibility (WCAG / a11y)",
      "Cross-Browser Compatibility",
    ],
  },
  {
    title: "APIs, Auth & Data Layer",
    description: "Secure backend integration, auth guards, and full-stack data literacy.",
    items: [
      "REST API Integration",
      "Auth & RBAC",
      "Protected Routes",
      "Axios & Fetch API",
      "Node.js & Express",
      "PostgreSQL & MongoDB",
    ],
  },
  {
    title: "Performance, SEO & Tooling",
    description: "Production quality, search/AI discoverability, and daily workflow tools.",
    items: [
      "Core Web Vitals",
      "Technical SEO & JSON-LD",
      "Git & GitHub Actions",
      "Swagger UI & Postman",
      "Chrome DevTools",
      "Figma",
    ],
  },
];
