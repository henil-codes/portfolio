export const SITE = {
  name: "Henilkumar Patel",
  initials: "HP",
  title: "Henilkumar Patel - Software Developer",
  description: "TODO: one-sentence summary",
  resume: "/resume.pdf",
  email: "hello@henilkumar.com",
} as const;

export const NAV = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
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
    href: "https://www.linkedin.com/in/TODO",
    icon: "ph:linkedin-logo",
  },
  { label: "Email", href: `mailto:${SITE.email}`, icon: "ph:envelope-simple" },
] as const;
