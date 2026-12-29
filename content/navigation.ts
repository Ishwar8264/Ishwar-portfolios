import type { NavbarConfig } from "@/types/navigation";
import { resumeHref } from "@/content/profile";

export const navbarConfig: NavbarConfig = {
  brand: {
    name: "Ishwar Sahani",
    shortName: "Ishwar",
    href: "#home",
  },
  links: [
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "About", href: "#about" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],
  cta: {
    label: "Resume",
    href: resumeHref,
    download: true,
  },
};
