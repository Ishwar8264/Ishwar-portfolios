import { certificationsData } from "@/content/certifications";
import { experienceData } from "@/content/experience";
import { contactData, profileData, resumeHref } from "@/content/profile";
import { featuredProjects } from "@/content/projects";

/** Shared metadata and structured data for the portfolio. */

export const siteConfig = {
  name: "Ishwar Sahani",
  /** Birth name / alternate name — used by AI engines for entity resolution. */
  alternateName: "Ishwar Kumar",
  /** Short brand handle used in navbars, PWA manifests, OG `site_name`. */
  shortName: "Ishwar",
  /** Concise identity, role, and location for search results. */
  title: "Ishwar Sahani | Software Engineer in Gurugram",
  /**
   * Meta description — 150-160 chars. Front-loaded with the primary
   * entity + role + location so snippets read cleanly on Google.
   */
  description:
    "Ishwar Sahani, Software Engineer in Gurugram building Next.js, React, and TypeScript platforms (Klakar & DiziVizi). Open to full-time Software Engineer roles.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ishwar8264.github.io",
  locale: "en_IN",
  ogLocale: "en_IN",
  geo: {
    region: "IN-HR",
    placename: "Gurugram, Haryana, India",
    position: "28.4595;77.0266",
    icbm: "28.4595, 77.0266",
  },
  profileImage: {
    path: "/images/profile/img-2.webp",
    width: 899,
    height: 1599,
    alt: "Portrait of Ishwar Sahani, Software Engineer in Gurugram, India",
  },
  logo: {
    path: "/icon-512.png",
    width: 512,
    height: 512,
    alt: "Ishwar Sahani — personal brand logo",
  },
  /** Focused, zero-stuffing 2027 entity & stack identifiers. */
  keywords: [
    "Ishwar Sahani",
    "Ishwar Kumar",
    "Software Engineer",
    "Software Engineer Gurugram",
    "Riverhead Software Pvt. Ltd.",
    "Klakar",
    "DiziVizi",
    "Nikharta Roop",
    "Next.js",
    "React.js",
    "TypeScript",
    "Tailwind CSS",
    "Better Auth",
    "Zustand",
  ],
  social: {
    linkedIn: "https://www.linkedin.com/in/ishwarsahani/",
    github: "https://github.com/Ishwar8264",
  },
} as const;

export const TOPIC_AUTHORITY = [
  "Next.js (App Router, Server Components, Turbopack)",
  "React.js (React 19, Hooks, Server Components, Suspense)",
  "TypeScript (strict typing, generics, API contracts)",
  "Tailwind CSS (v4, design tokens, responsive UI)",
  "Zustand & Redux Toolkit (predictable client state)",
  "Mapbox GL JS (interactive 3D maps, geo-pin clustering)",
  "shadcn/ui & Radix UI (accessible component primitives)",
  "Authentication & RBAC (Better Auth, multi-device sessions, protected routes)",
  "Backend APIs, Database Schema Design & Payment Checkout Workflows",
  "REST API Integration (Swagger UI, typed client layers)",
  "Web Performance (Core Web Vitals, asset optimization)",
  "Technical SEO & GEO (metadata, JSON-LD, llms.txt, sitemaps)",
  "Node.js, Express, PostgreSQL & MongoDB",
] as const;

export function getSiteUrl() {
  return siteConfig.url.endsWith("/")
    ? siteConfig.url.slice(0, -1)
    : siteConfig.url;
}

export function absoluteUrl(path = "/") {
  return new URL(path, `${getSiteUrl()}/`).toString();
}

/** Builds Schema.org identity, employment, credential, and project graph from content/*.ts. */
export function buildJsonLdGraph() {
  const siteUrl = getSiteUrl();
  const pageUrl = absoluteUrl("/");
  const profileImageUrl = absoluteUrl(siteConfig.profileImage.path);
  const logoUrl = absoluteUrl(siteConfig.logo.path);
  const currentEmployer =
    experienceData.find((item) => item.current) ?? experienceData[0];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}#website`,
        url: siteUrl,
        name: siteConfig.name,
        alternateName: siteConfig.alternateName,
        description: siteConfig.description,
        inLanguage: "en-IN",
        image: { "@id": `${siteUrl}#logo` },
        publisher: { "@id": `${siteUrl}#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}#webpage`,
        url: pageUrl,
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: "en-IN",
        dateModified: "2026-12-30",
        isPartOf: { "@id": `${siteUrl}#website` },
        about: { "@id": `${siteUrl}#person` },
        mainEntity: { "@id": `${siteUrl}#person` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: profileImageUrl,
          width: siteConfig.profileImage.width,
          height: siteConfig.profileImage.height,
        },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}#person`,
        name: siteConfig.name,
        alternateName: siteConfig.alternateName,
        givenName: "Ishwar",
        familyName: "Sahani",
        additionalName: "Kumar",
        url: siteUrl,
        image: profileImageUrl,
        description: siteConfig.description,
        jobTitle: profileData.role,
        headline: `${profileData.role} — Next.js, React, TypeScript | ${profileData.location}`,
        mainEntityOfPage: { "@id": `${siteUrl}#webpage` },
        sameAs: [
          contactData.linkedin,
          contactData.github,
          absoluteUrl(resumeHref),
        ],
        email: contactData.email,
        telephone: contactData.phone,
        knowsAbout: Array.from(
          new Set([...TOPIC_AUTHORITY, ...profileData.focus]),
        ),
        knowsLanguage: ["en-IN", "hi-IN"],
        nationality: {
          "@type": "Country",
          name: "India",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: profileData.educationInstitution,
        },
        hasCredential: certificationsData.map((cert) => ({
          "@type": "EducationalOccupationalCredential",
          name: cert.title,
          credentialCategory: cert.kind,
          recognizedBy: {
            "@type": "Organization",
            name: cert.issuer,
          },
          ...(cert.proofUrl ? { url: cert.proofUrl } : {}),
        })),
        hasOccupation: {
          "@type": "Occupation",
          name: profileData.role,
          occupationLocation: {
            "@type": "City",
            name: "Gurugram",
          },
          skills: TOPIC_AUTHORITY.join(", "),
        },
        ...(currentEmployer
          ? {
              worksFor: {
                "@type": "Organization",
                name: currentEmployer.company,
              },
            }
          : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Gurugram",
          addressRegion: "Haryana",
          addressCountry: "IN",
        },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}#featured-projects`,
        name: `Featured production platforms by ${siteConfig.name}`,
        description: `Production web platforms engineered by ${siteConfig.name}: ${featuredProjects
          .map((project) => project.title)
          .join(", ")}.`,
        itemListElement: featuredProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.title,
            applicationCategory: "WebApplication",
            operatingSystem: "Web",
            description: project.description,
            url: project.liveUrl,
            image: absoluteUrl(project.imageSrc),
            author: { "@id": `${siteUrl}#person` },
            keywords: project.stack.join(", "),
          },
        })),
      },
      {
        "@type": "ImageObject",
        "@id": `${siteUrl}#logo`,
        url: logoUrl,
        width: siteConfig.logo.width,
        height: siteConfig.logo.height,
        caption: siteConfig.logo.alt,
      },
    ],
  };
}
