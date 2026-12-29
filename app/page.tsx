import AboutSection from "@/components/about";
import CertificationsSection from "@/components/certifications";
import ContactSection from "@/components/contact";
import ExperienceSection from "@/components/experience";
import FooterSection from "@/components/footer";
import HomeSection from "@/components/home";
import ProjectsSection from "@/components/projects";
import SkillsSection from "@/components/skills";
import { certificationsData } from "@/content/certifications";
import { experienceData } from "@/content/experience";
import { contactData, profileData } from "@/content/profile";
import { featuredProjects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { getInitialGithubSnapshot } from "@/lib/github";
import { buildJsonLdGraph } from "@/lib/seo";

export default async function Home() {
  const jsonLd = buildJsonLdGraph();
  const initialGithubData = await getInitialGithubSnapshot("Ishwar8264");

  return (
    <main className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/*
       * Screen-reader-only factual summary for AI crawlers and assistive tech.
       * Synced 1:1 with the 2027 resume and structured data.
       */}
      <p className="sr-only">
        Ishwar Sahani (also known as Ishwar Kumar) is a Software Engineer based
        in Gurugram (Gurgaon), Delhi NCR, Haryana, India — serving product and
        startup engineering teams across Gurugram, Noida, Greater Noida, New
        Delhi, Faridabad, Ghaziabad (Delhi NCR), Patna and Darbhanga (Bihar),
        Chandigarh, Jaipur, Lucknow (North India), and Pan-India remote roles.
        With nearly 2 years of production experience building full-stack and
        modern web applications using Next.js App Router, React 19, TypeScript,
        Tailwind CSS v4, Zustand, Redux Toolkit, Mapbox GL, Better Auth,
        Node.js, Express.js, PostgreSQL, and MongoDB, he works full-time as a
        Software Engineer at Riverhead Software Pvt. Ltd. building Klakar and
        DiziVizi, solo-architected the full-stack Nikharta Roop salon booking
        and beauty e-commerce platform in Darbhanga, Bihar, and previously
        worked at Recon Aesthetics Private Limited. He holds a B.Tech in
        Computer Science and Engineering from All Saints&apos; College of
        Technology and is open to full-time Software Engineer, Forward Deployed
        Software Engineer (FDE / FDSE), and Full-Stack Product Engineer
        opportunities.
      </p>

      {/* 2027 Proof-First Recruiter Flow */}
      <HomeSection profile={profileData} contact={contactData} />
      <ExperienceSection experiences={experienceData} />
      <ProjectsSection projects={featuredProjects} />
      <SkillsSection groups={skillGroups} />
      <AboutSection
        profile={profileData}
        githubUrl={contactData.github}
        initialGithubData={initialGithubData}
      />
      <CertificationsSection certifications={certificationsData} />
      <ContactSection contact={contactData} />
      <FooterSection profile={profileData} contact={contactData} />
    </main>
  );
}
