export interface SkillGroup {
  id: string;
  title: string;
  icon: string;
  items: string[];
  extra?: { label: "Coursework" | "Learning"; items: string[] };
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    icon: "ph:code-bold",
    items: ["TypeScript", "JavaScript", "SQL", "Java", "HTML5", "CSS3"],
    extra: { label: "Coursework", items: ["Python", "C#", "C/C++", "PHP"] },
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "ph:browser-bold",
    items: [
      "React 19",
      "Vite",
      "React Router",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
      "React Hook Form",
      "Accessibility",
      "Responsive design",
    ],
    extra: { label: "Learning", items: ["Next.js", "React Native"] },
  },
  {
    id: "backend",
    title: "Backend",
    icon: "ph:hard-drives-bold",
    items: [
      "Node.js",
      "Fastify",
      "Hono",
      "REST APIs",
      "Zod",
      "WebSockets (Socket.IO)",
      "Spring MVC",
      "Jakarta EE",
    ],
    extra: {
      label: "Coursework",
      items: ["Express", "Spring Boot", "FastAPI"],
    },
  },
  {
    id: "data",
    title: "Data",
    icon: "ph:database-bold",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Drizzle ORM"],
  },
  {
    id: "devops",
    title: "Cloud & DevOps",
    icon: "ph:cloud-bold",
    items: [
      "Docker",
      "GitHub Actions CI/CD",
      "Terraform",
      "AWS (EC2, IAM)",
      "Vercel",
      "Netlify",
      "Render",
      "Linux/Bash",
    ],
  },
  {
    id: "security",
    title: "Security",
    icon: "ph:shield-check-bold",
    items: [
      "JWT",
      "OAuth 2.0",
      "RBAC",
      "bcrypt",
      "HMAC verification",
      "Dependency auditing",
      "PIPEDA privacy consent",
    ],
  },
  {
    id: "testing",
    title: "Testing",
    icon: "ph:test-tube-bold",
    items: ["Vitest (integration)", "JUnit 5", "Mockito"],
  },
  {
    id: "automation",
    title: "Automation",
    icon: "ph:flow-arrow-bold",
    items: [
      "Power Automate",
      "Office Scripts",
      "Microsoft Forms",
      "Excel Online",
    ],
  },
  {
    id: "ai",
    title: "AI dev tools",
    icon: "ph:sparkle-bold",
    items: ["Claude Code", "GitHub Copilot", "Cursor"],
  },
];
