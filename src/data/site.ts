export const SITE = {
  name: "Henilkumar Patel",
  initials: "HP",
  title: "Henilkumar Patel - Software Developer",
  description:
    "Full-stack developer in Brampton, Ontario, building with TypeScript, React, Node.js, and PostgreSQL.",
  resume: "/henilkumar_patel_resume.pdf",
  email: "contact@henilkumar.com",
} as const;

export const NAV = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
] as const;

export const SOCIALS = [
  {
    label: "Github",
    href: "https://github.com/henil-codes",
    icon: "ph:github-logo",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/henilkumar-patel",
    icon: "ph:linkedin-logo",
  },
  { label: "Email", href: `mailto:${SITE.email}`, icon: "ph:envelope-simple" },
] as const;

export const GISCUS = {
  repo: "henil-codes/portfolio",
  repoId: "R_kgDOWJc1NQ",
  category: "Blog comments",
  categoryId: "DIC_kwDOWJc1Nc4DN4Sd",
} as const;
