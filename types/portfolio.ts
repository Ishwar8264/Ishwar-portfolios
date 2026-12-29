export type ProfileData = {
  name: string;
  alternateName: string;
  role: string;
  experienceYears: string;
  availability: string;
  location: string;
  education: string;
  educationInstitution: string;
  educationPeriod: string;
  tagline: string;
  heroPitch: string;
  summary: string;
  aboutParagraphs: string[];
  focus: string[];
  primaryStack: string;
  specialty: string;
};

export type ContactData = {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  whatsapp?: string;
};

export type SkillGroup = {
  title: string;
  description?: string;
  items: string[];
};

export type ProjectGalleryItem = {
  src: string;
  alt: string;
  label: string;
  title: string;
  caption: string;
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectCaseStudy = {
  overview: string;
  challenge: string;
  architecture: string[];
  impact: string[];
};

export type ProjectData = {
  slug: string;
  tier: "flagship" | "client";
  title: string;
  subtitle: string;
  role: string;
  period: string;
  company?: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  imageSrc: string;
  imageAlt: string;
  gallery?: ProjectGalleryItem[];
  metrics?: ProjectMetric[];
  repoUrl?: string;
  status: string;
  caseStudy?: ProjectCaseStudy;
};

export type ExperienceProductTrack = {
  name: string;
  url?: string;
  period: string;
  tagline: string;
  highlights: string[];
  stack: string[];
};

export type ExperienceData = {
  kind?: "job";
  company: string;
  companyUrl?: string;
  role: string;
  period: string;
  location: string;
  projectName?: string;
  projectUrl?: string;
  current?: boolean;
  summary?: string;
  focusAreas?: string[];
  highlights: string[];
  productTracks?: ExperienceProductTrack[];
};

export type CertificationData = {
  title: string;
  issuer: string;
  issuerUrl?: string;
  description: string;
  kind?: string;
  issuedAt?: string;
  result?: string;
  credentialId?: string;
  credentialUrl?: string;
  proofUrl?: string;
  imageSrc?: string;
  imageAlt?: string;
  skills?: string[];
};
