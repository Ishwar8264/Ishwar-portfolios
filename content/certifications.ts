import type { CertificationData } from "@/types/portfolio";

export const certificationsData: CertificationData[] = [
  {
    title: "Frontend Developer (React)",
    issuer: "HackerRank",
    description:
      "Role certification validating practical React.js component engineering, state management, lifecycle patterns, and modern JavaScript problem-solving.",
    kind: "Role Certification",
    issuedAt: "April 2025",
    result: "Verified React Track",
    skills: ["React.js", "JavaScript", "Component State", "Frontend Engineering"],
  },
  {
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    description:
      "Official Anthropic track covering foundation model literacy, structured prompting frameworks, and applied AI engineering workflows.",
    kind: "Certificate",
    issuedAt: "March 2026",
    result: "Anthropic Verified",
    imageSrc: "/images/certifications/ai-fluency-framework-foundations.webp",
    imageAlt:
      "Anthropic AI Fluency Framework and Foundations certificate for Ishwar Sahani",
    skills: ["AI Foundations", "Model Literacy", "AI Workflows", "Applied AI"],
  },
  {
    title: "MERN Full Stack Development",
    issuer: "Ducat Education",
    description:
      "Comprehensive full-stack engineering program covering React.js, Node.js, Express.js, and MongoDB across end-to-end web application builds.",
    kind: "Certificate",
    issuedAt: "August 2024",
    credentialId: "3112022884306590",
    proofUrl:
      "https://www.linkedin.com/feed/update/urn:li:activity:7169335298798157824/",
    imageSrc: "/images/certifications/mern-ducat.webp",
    imageAlt: "Ducat MERN Full Stack certificate preview for Ishwar Sahani",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "Digital Productivity with AI",
    issuer: "Passport to Earning (P2E) Skills",
    description:
      "Applied AI productivity certification focused on modern digital workflows and faster day-to-day execution.",
    kind: "Certificate",
    issuedAt: "June 2025",
    result: "Score: 85%",
    proofUrl:
      "https://www.linkedin.com/feed/update/urn:li:activity:7344322357949304832/",
    imageSrc: "/images/certifications/digital-productivity-ai.webp",
    imageAlt:
      "Passport to Earning Digital Productivity with AI certificate for Ishwar Sahani",
    skills: ["AI Productivity", "Workflow Automation", "Applied AI"],
  },
];
