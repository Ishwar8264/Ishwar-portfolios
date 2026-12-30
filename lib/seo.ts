import { certificationsData } from "@/content/certifications";
import { experienceData } from "@/content/experience";
import { contactData, profileData, resumeHref } from "@/content/profile";
import { featuredProjects } from "@/content/projects";

/** Shared Google Search, Regional India SEO, OpenGraph, and Schema.org configuration. */

export const REGIONAL_HUBS = [
  // Delhi NCR Tech Corridor
  { type: "City", name: "Gurugram" },
  { type: "City", name: "Gurgaon" },
  { type: "City", name: "Noida" },
  { type: "City", name: "Greater Noida" },
  { type: "City", name: "New Delhi" },
  { type: "City", name: "Delhi" },
  { type: "City", name: "Faridabad" },
  { type: "City", name: "Ghaziabad" },
  { type: "AdministrativeArea", name: "Delhi NCR" },
  { type: "AdministrativeArea", name: "Haryana" },
  // Bihar & Mithila Regional Corridor
  { type: "City", name: "Darbhanga" },
  { type: "City", name: "Patna" },
  { type: "City", name: "Muzaffarpur" },
  { type: "City", name: "Madhubani" },
  { type: "City", name: "Samastipur" },
  { type: "AdministrativeArea", name: "Bihar" },
  // Broader North India Tech Hubs
  { type: "City", name: "Chandigarh" },
  { type: "City", name: "Jaipur" },
  { type: "City", name: "Lucknow" },
  { type: "AdministrativeArea", name: "North India" },
  { type: "Country", name: "India" },
] as const;

export const siteConfig = {
  name: "Ishwar Sahani",
  /** Alternate name for entity resolution across Google Knowledge Graph & AI search. */
  alternateName: "Ishwar Kumar",
  /** Short brand handle used in navbars, PWA manifests, and title templates. */
  shortName: "Ishwar Sahani",
  /**
   * Google SERP-optimized title combining Name + Role + Primary Tech Stack + Delhi NCR.
   */
  title:
    "Ishwar Sahani — Software Engineer | Next.js, React & TypeScript (Delhi NCR)",
  /**
   * 159-char Google SERP-optimized description matching name, role, Gurugram/Noida/Delhi NCR
   * + Bihar, core stack, and all 3 live production platforms.
   */
  description:
    "Ishwar Sahani — Software Engineer in Gurugram (Gurgaon / Noida / Delhi NCR) & Bihar building Next.js, React, TypeScript & full-stack apps: Klakar, DiziVizi & Nikharta Roop.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ishwar8264.github.io",
  locale: "en_IN",
  ogLocale: "en_IN",
  geo: {
    region: "IN-HR",
    placename: "Gurugram, Delhi NCR, India",
    position: "28.4595;77.0266",
    icbm: "28.4595, 77.0266",
  },
  profileImage: {
    path: "/images/profile/img-2.webp",
    width: 899,
    height: 1599,
    alt: "Ishwar Sahani — Software Engineer in Gurugram, Delhi NCR, India",
  },
  ogImage: {
    path: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: "Ishwar Sahani — Software Engineer in Gurugram (Delhi NCR) building Next.js, React & TypeScript production platforms (Klakar, DiziVizi & Nikharta Roop)",
  },
  logo: {
    path: "/icon-512.png",
    width: 512,
    height: 512,
    alt: "Ishwar Sahani — Software Engineer personal brand mark",
  },
  /**
   * High-volume Google India search queries across Identity, Role, Compound Tech Stacks,
   * Delhi NCR (Gurugram, Gurgaon, Noida, Delhi), Bihar (Patna, Darbhanga), and North India.
   */
  keywords: [
    // Identity & Brand
    "Ishwar Sahani",
    "Ishwar Kumar",
    "Ishwar Sahani Portfolio",
    "Ishwar Sahani Software Engineer",
    "Ishwar8264",
    // Primary Role + Forward Deployed (FDE / FDSE) + Delhi NCR Hubs
    "Software Engineer",
    "Forward Deployed Engineer",
    "Forward Deployed Software Engineer",
    "FDE",
    "FDSE",
    "Forward Deployed Engineer India",
    "Forward Deployed Engineer Delhi NCR",
    "Forward Deployed AI Engineer Next.js TypeScript",
    "Product Software Engineer",
    "Software Engineer Delhi NCR",
    "Software Engineer Gurugram",
    "Software Engineer Gurgaon",
    "Software Engineer Noida",
    "Software Engineer New Delhi",
    "Software Engineer North India",
    "Software Engineer India",
    // High-Volume Compound Stack Searches on Google India
    "Next.js Software Engineer Delhi NCR",
    "React.js Next.js Developer Gurgaon Noida",
    "Full Stack Software Engineer React Node.js Next.js",
    "Next.js TypeScript Tailwind CSS Software Engineer",
    "SDE Full Stack React Next.js TypeScript",
    "MERN Stack Software Engineer Gurgaon Noida Delhi",
    "React PostgreSQL MongoDB Full Stack Engineer",
    // Bihar & Regional Authority (Patna, Darbhanga, Mithila, North India)
    "Software Engineer Bihar",
    "Software Engineer Patna Bihar",
    "Software Engineer Darbhanga Bihar",
    "Full Stack Web Application Developer Patna Darbhanga",
    "Custom E-Commerce and Booking Platform Engineer Bihar",
    "Software Engineer Chandigarh Jaipur Lucknow",
    // Shipped Production Platforms & Core Stack Entities
    "Riverhead Software Pvt. Ltd.",
    "Klakar",
    "DiziVizi",
    "Nikharta Roop Darbhanga",
    "Next.js App Router",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "Zustand",
    "Better Auth",
    "Mapbox GL",
    "Node.js",
    "PostgreSQL",
  ],
  social: {
    linkedIn: "https://www.linkedin.com/in/ishwarsahani/",
    github: "https://github.com/Ishwar8264",
  },
} as const;

export const TOPIC_AUTHORITY = [
  "Next.js (App Router, Server Components, Static Exports, Turbopack)",
  "React.js (React 19, Hooks, Server Components, Suspense)",
  "TypeScript (strict type systems, generics, API contracts)",
  "Tailwind CSS v4 (design tokens, responsive design systems)",
  "State Management (Zustand, Redux Toolkit, MobX, React Context)",
  "Interactive 3D Maps (Mapbox GL JS, geo-tagged clustering)",
  "UI Component Systems (shadcn/ui, Radix UI, Base UI, WCAG accessibility)",
  "Authentication & Security (Better Auth, RBAC, multi-device sessions)",
  "Backend APIs & Database Design (Node.js, Express, PostgreSQL, MongoDB, REST APIs)",
  "E-Commerce & Payment Workflows (UPI, Cards, NetBanking checkout systems)",
  "Web Performance & Core Web Vitals (LCP, INP, CLS optimization)",
  "Technical SEO & GEO (Metadata, Schema.org JSON-LD, XML Sitemaps, llms.txt)",
  "Forward Deployed Engineering (FDE / FDSE — Zero-to-One full-stack delivery, client workflows & applied AI)",
] as const;

export function getSiteUrl() {
  return siteConfig.url.endsWith("/")
    ? siteConfig.url.slice(0, -1)
    : siteConfig.url;
}

export function absoluteUrl(path = "/") {
  return new URL(path, `${getSiteUrl()}/`).toString();
}

/** Builds Schema.org identity, regional NCR/Bihar/North-India coverage, and project graph. */
export function buildJsonLdGraph() {
  const siteUrl = getSiteUrl();
  const pageUrl = absoluteUrl("/");
  const profileImageUrl = absoluteUrl(siteConfig.profileImage.path);
  const ogImageUrl = absoluteUrl(siteConfig.ogImage.path);
  const logoUrl = absoluteUrl(siteConfig.logo.path);
  const currentEmployer =
    experienceData.find((item) => item.current) ?? experienceData[0];

  const regionalEntities = REGIONAL_HUBS.map((hub) => ({
    "@type": hub.type,
    name: hub.name,
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}#website`,
        url: pageUrl,
        name: `${siteConfig.name} — Software Engineer Portfolio`,
        alternateName: siteConfig.alternateName,
        description: siteConfig.description,
        inLanguage: "en-IN",
        keywords: siteConfig.keywords.join(", "),
        about: { "@id": `${siteUrl}#person` },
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
        dateCreated: "2024-06-01T09:00:00+05:30",
        dateModified: "2026-12-30T12:30:00+05:30",
        isPartOf: { "@id": `${siteUrl}#website` },
        about: { "@id": `${siteUrl}#person` },
        mainEntity: { "@id": `${siteUrl}#person` },
        spatialCoverage: regionalEntities,
        significantLink: [
          ...featuredProjects.map((project) =>
            absoluteUrl(`/projects/${project.slug}`),
          ),
          ...featuredProjects.map((project) => project.liveUrl),
          contactData.github,
          contactData.linkedin,
          absoluteUrl(resumeHref),
        ],
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: ogImageUrl,
          width: siteConfig.ogImage.width,
          height: siteConfig.ogImage.height,
          caption: siteConfig.ogImage.alt,
        },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}#person`,
        identifier: "Ishwar8264",
        name: siteConfig.name,
        alternateName: siteConfig.alternateName,
        givenName: "Ishwar",
        familyName: "Sahani",
        additionalName: "Kumar",
        url: pageUrl,
        image: profileImageUrl,
        description: siteConfig.description,
        jobTitle: profileData.role,
        headline: `${profileData.role} — Next.js, React, TypeScript & Full-Stack Web Platforms | Gurugram, Noida, Delhi NCR & Bihar`,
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
            ...(cert.issuerUrl ? { url: cert.issuerUrl } : {}),
          },
          ...(cert.proofUrl ? { url: cert.proofUrl } : {}),
        })),
        hasOccupation: [
          {
            "@type": "Occupation",
            name: profileData.role,
            occupationLocation: [
              { "@type": "City", name: "Gurugram" },
              { "@type": "City", name: "Noida" },
              { "@type": "City", name: "New Delhi" },
              { "@type": "AdministrativeArea", name: "Delhi NCR" },
              { "@type": "City", name: "Patna" },
              { "@type": "City", name: "Darbhanga" },
              { "@type": "AdministrativeArea", name: "Bihar" },
              { "@type": "Country", name: "India" },
            ],
            skills: TOPIC_AUTHORITY.join(", "),
          },
          {
            "@type": "Occupation",
            name: "Forward Deployed Software Engineer (FDE)",
            occupationLocation: [
              { "@type": "AdministrativeArea", name: "Delhi NCR" },
              { "@type": "Country", name: "India" },
            ],
            skills:
              "Zero-to-One Full-Stack Prototyping, Next.js, TypeScript, Better Auth, Applied AI Workflows, REST APIs, Database Design",
          },
        ],
        ...(currentEmployer
          ? {
              worksFor: {
                "@type": "Organization",
                name: currentEmployer.company,
              },
            }
          : {}),
        workLocation: regionalEntities,
        homeLocation: {
          "@type": "Place",
          name: "Gurugram (Delhi NCR) & Darbhanga, Bihar, India",
        },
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
        name: `Featured production platforms built by ${siteConfig.name}`,
        description: `Production web platforms and full-stack case studies engineered by ${siteConfig.name}: ${featuredProjects
          .map((project) => project.title)
          .join(", ")}.`,
        itemListElement: featuredProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(`/projects/${project.slug}`),
          item: {
            "@type": "SoftwareApplication",
            name: project.title,
            applicationCategory: "WebApplication",
            operatingSystem: "Web",
            description: project.description,
            url: project.liveUrl,
            mainEntityOfPage: absoluteUrl(`/projects/${project.slug}`),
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
