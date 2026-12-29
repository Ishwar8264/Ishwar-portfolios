import { certificationsData } from "@/content/certifications";
import { experienceData } from "@/content/experience";
import { contactData, profileData, resumeHref } from "@/content/profile";
import { featuredProjects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { absoluteUrl, getSiteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const siteUrl = getSiteUrl();

  const lines: string[] = [
    `# ${profileData.name} (${profileData.role})`,
    "",
    `> ${profileData.summary}`,
    "",
    `- **Portfolio:** ${siteUrl}`,
    `- **Role:** ${profileData.role} (${profileData.availability})`,
    `- **Location:** ${profileData.location}`,
    `- **Experience:** ${profileData.experienceYears}`,
    `- **Education:** ${profileData.education} — ${profileData.educationInstitution} (${profileData.educationPeriod})`,
    `- **Email:** ${contactData.email}`,
    `- **LinkedIn:** ${contactData.linkedin}`,
    `- **GitHub:** ${contactData.github}`,
    `- **Resume (PDF):** ${absoluteUrl(resumeHref)}`,
    `- **Full AI Context:** ${absoluteUrl("/llms-full.txt")}`,
    "",
    "## Work Experience",
    ...experienceData.map(
      (exp) =>
        `- **${exp.role} at ${exp.company}** (${exp.period}, ${exp.location}): ${exp.summary}`,
    ),
    "",
    "## Featured Production Platforms",
    ...featuredProjects.map(
      (p) =>
        `- **${p.title}** (${p.liveUrl}) — ${p.subtitle}. ${p.description} Stack: ${p.stack.join(", ")}.`,
    ),
    "",
    "## Engineering Stack",
    ...skillGroups.map((g) => `- **${g.title}:** ${g.items.join(", ")}`),
    "",
    "## Certifications",
    ...certificationsData.map(
      (c) => `- **${c.title}** — ${c.issuer} (${c.issuedAt})`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
