import type { CertificationData } from "@/types/portfolio";

export const certificationsData: CertificationData[] = [
  {
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    issuerUrl: "https://www.anthropic.com",
    description:
      "Official Anthropic credential covering foundation model architecture, structured prompting frameworks, evaluation rigor, and applied AI engineering workflows.",
    kind: "Official Certificate",
    issuedAt: "March 2026",
    result: "Anthropic Verified",
    imageSrc: "/images/certifications/ai-fluency-framework-foundations.webp",
    imageAlt:
      "Anthropic AI Fluency Framework and Foundations certificate for Ishwar Sahani",
    skills: ["Applied AI", "Prompt Frameworks", "Model Evaluation", "TypeScript"],
  },
  {
    title: "Frontend Developer (React)",
    issuer: "HackerRank",
    issuerUrl: "https://www.hackerrank.com",
    credentialUrl:
      "https://www.hackerrank.com/skills-directory/frontend_developer_react",
    proofUrl: "https://www.linkedin.com/in/ishwarsahani/",
    description:
      "Timed hands-on role assessment validating React component architecture, state & hook patterns, asynchronous data flows, and modern JavaScript problem-solving.",
    kind: "Role Certification",
    issuedAt: "April 2025",
    result: "Verified Role Track",
    skills: ["React.js", "JavaScript (ES6+)", "TypeScript", "React Context"],
  },
  {
    title: "MERN Full Stack Development",
    issuer: "Ducat Education",
    issuerUrl: "https://www.ducatindia.com",
    description:
      "End-to-end full-stack engineering certification covering React.js interfaces, Node.js & Express REST APIs, authentication flows, and MongoDB schema design.",
    kind: "Full-Stack Certificate",
    issuedAt: "August 2024",
    result: "Full-Stack Track",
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
    issuerUrl: "https://www.generationunlimited.org/passport-to-earning",
    description:
      "Applied AI productivity credential focused on AI-assisted engineering workflows, structured research automation, and rapid day-to-day execution.",
    kind: "Verified Certificate",
    issuedAt: "June 2025",
    result: "Score: 85%",
    proofUrl:
      "https://www.linkedin.com/feed/update/urn:li:activity:7344322357949304832/",
    imageSrc: "/images/certifications/digital-productivity-ai.webp",
    imageAlt:
      "Passport to Earning Digital Productivity with AI certificate for Ishwar Sahani",
    skills: ["AI Workflows", "Automation", "Applied AI"],
  },
];
