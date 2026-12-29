import type { MetadataRoute } from "next";

import { featuredProjects } from "@/content/projects";
import { absoluteUrl, siteConfig } from "@/lib/seo";

export const dynamic = "force-static";

const LAST_MODIFIED = new Date("2026-12-30T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const profileImageUrl = absoluteUrl(siteConfig.profileImage.path);
  const logoUrl = absoluteUrl(siteConfig.logo.path);
  const resumeUrl = absoluteUrl("/resume/resume_ishwar_sahani.pdf");

  const projectEntries: MetadataRoute.Sitemap = featuredProjects.map(
    (project) => ({
      url: absoluteUrl(`/projects/${project.slug}`),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
      images: Array.from(
        new Set([
          absoluteUrl(project.imageSrc),
          ...(project.gallery?.map((item) => absoluteUrl(item.src)) ?? []),
        ]),
      ),
    }),
  );

  return [
    {
      url: absoluteUrl("/"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
      images: Array.from(
        new Set([
          absoluteUrl(siteConfig.ogImage.path),
          profileImageUrl,
          logoUrl,
          ...featuredProjects.flatMap((project) => [
            absoluteUrl(project.imageSrc),
            ...(project.gallery?.map((item) => absoluteUrl(item.src)) ?? []),
          ]),
        ]),
      ),
    },
    ...projectEntries,
    {
      url: resumeUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
