import { featuredProjects } from "@/content/projects";
import { absoluteUrl, siteConfig } from "@/lib/seo";

export const dynamic = "force-static";

const LAST_MODIFIED = "2026-12-30";

type SitemapUrlEntry = {
  loc: string;
  lastmod: string;
  changefreq: "weekly" | "monthly";
  priority: string;
  images?: string[];
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const homeImages = Array.from(
    new Set([
      absoluteUrl(siteConfig.ogImage.path),
      absoluteUrl(siteConfig.profileImage.path),
      absoluteUrl(siteConfig.logo.path),
      ...featuredProjects.flatMap((project) => [
        absoluteUrl(project.imageSrc),
        ...(project.gallery?.map((item) => absoluteUrl(item.src)) ?? []),
      ]),
    ]),
  );

  const entries: SitemapUrlEntry[] = [
    {
      loc: absoluteUrl("/"),
      lastmod: LAST_MODIFIED,
      changefreq: "weekly",
      priority: "1.0",
      images: homeImages,
    },
    ...featuredProjects.map((project) => ({
      loc: absoluteUrl(`/projects/${project.slug}`),
      lastmod: LAST_MODIFIED,
      changefreq: "monthly" as const,
      priority: "0.9",
      images: Array.from(
        new Set([
          absoluteUrl(project.imageSrc),
          ...(project.gallery?.map((item) => absoluteUrl(item.src)) ?? []),
        ]),
      ),
    })),
  ];

  // Strict sitemaps.org XSD sequence order:
  // 1. <loc> -> 2. <lastmod> -> 3. <changefreq> -> 4. <priority> -> 5. <image:image> (##other LAST)
  const urlBlocks = entries
    .map((entry) => {
      const imageXml = (entry.images ?? [])
        .map(
          (img) =>
            `    <image:image>\n      <image:loc>${escapeXml(img)}</image:loc>\n    </image:image>`,
        )
        .join("\n");

      return [
        "  <url>",
        `    <loc>${escapeXml(entry.loc)}</loc>`,
        `    <lastmod>${entry.lastmod}</lastmod>`,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        ...(imageXml ? [imageXml] : []),
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    urlBlocks,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
