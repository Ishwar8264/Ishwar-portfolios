import { certificationsData } from "@/content/certifications";
import { experienceData } from "@/content/experience";
import { contactData, profileData, resumeHref } from "@/content/profile";
import { featuredProjects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { TOPIC_AUTHORITY, absoluteUrl, getSiteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const siteUrl = getSiteUrl();

  const sections: string[] = [
    `# ${profileData.name} — Complete Technical Portfolio Reference`,
    "",
    `> ${profileData.summary}`,
    "",
    "## Identity & Contact",
    `- **Full Name:** ${profileData.name} (Alternate: ${profileData.alternateName})`,
    `- **Primary Role:** ${profileData.role}`,
    `- **Availability:** ${profileData.availability}`,
    `- **Location:** ${profileData.location}`,
    `- **Experience:** ${profileData.experienceYears}`,
    `- **Education:** ${profileData.education}, ${profileData.educationInstitution} (${profileData.educationPeriod})`,
    `- **Website:** ${siteUrl}`,
    `- **Email:** ${contactData.email}`,
    `- **Phone:** ${contactData.phone}`,
    `- **LinkedIn:** ${contactData.linkedin}`,
    `- **GitHub:** ${contactData.github}`,
    `- **Resume PDF:** ${absoluteUrl(resumeHref)}`,
    "",
    "## About",
    ...profileData.aboutParagraphs.map((p) => `${p}\n`),
    "## Topic Authority",
    ...TOPIC_AUTHORITY.map((t) => `- ${t}`),
    "",
    "## Work Experience",
    ...experienceData.flatMap((exp) => [
      `### ${exp.role} — ${exp.company}`,
      `- **Period:** ${exp.period}`,
      `- **Location:** ${exp.location}`,
      `- **Summary:** ${exp.summary}`,
      ...(exp.productTracks
        ? [
            "- **Product Tracks:**",
            ...exp.productTracks.map(
              (track) =>
                `  - **${track.name}** (${track.url}, ${track.period}): ${track.tagline}`,
            ),
          ]
        : []),
      "- **Key Contributions:**",
      ...exp.highlights.map((h) => `  - ${h}`),
      ...(exp.focusAreas && exp.focusAreas.length > 0
        ? [`- **Technologies:** ${exp.focusAreas.join(", ")}`]
        : []),
      "",
    ]),
    "## Featured Production Platforms",
    ...featuredProjects.flatMap((project) => [
      `### ${project.title} (${project.liveUrl})`,
      `- **Subtitle:** ${project.subtitle}`,
      `- **Role:** ${project.role}${project.company ? ` at ${project.company}` : ""} (${project.period})`,
      `- **Status:** ${project.status}`,
      `- **Overview:** ${project.description}`,
      ...(project.metrics
        ? [
            `- **Metrics:** ${project.metrics
              .map((m) => `${m.value} ${m.label}`)
              .join(" · ")}`,
          ]
        : []),
      "- **Engineering Highlights:**",
      ...project.highlights.map((h) => `  - ${h}`),
      `- **Stack:** ${project.stack.join(", ")}`,
      ...(project.caseStudy
        ? [
            `- **Architecture Challenge:** ${project.caseStudy.challenge}`,
            ...project.caseStudy.architecture.map((a) => `  - ${a}`),
          ]
        : []),
      "",
    ]),
    "## Engineering Stack & Skills",
    ...skillGroups.flatMap((g) => [
      `### ${g.title}`,
      ...(g.description ? [`${g.description}`] : []),
      `- ${g.items.join(", ")}`,
      "",
    ]),
    "## Certifications & Credentials",
    ...certificationsData.map(
      (c) =>
        `- **${c.title}** — ${c.issuer} (${c.issuedAt}): ${c.description}`,
    ),
    "",
  ];

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
