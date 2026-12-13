export interface Job {
  company: string;
  title: string;
  type: string;
  start: string;
  end: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
  link?: { href: string; label: string };
}

export const JOBS: Job[] = [
  {
    company: "Agastya Heating & Cooling Inc.",
    title: "Freelance Web Developer",
    type: "Freelance · Sole developer",
    start: "Nov 2025",
    end: "Present",
    location: "Brampton, ON",
    summary:
      "Client-facing, sole developer for a local HVAC company's website.",
    highlights: [
      "Moved a client-only React SPA to statically pre-rendered pages: all 11 pages now indexable, each with its own title, description, canonical tag, JSON-LD and sitemap entry.",
      "Cut image payload 87% (5.0 MB → 642 KB) with an automated sharp/WebP pipeline.",
      "Took dependency vulnerabilities from 17 (13 high) to 0 and set up Dependabot.",
      "Fixed a contact form that was silently losing customer leads, and traced a production outage to a domain attached to the wrong Netlify team.",
      "Shipped a PIPEDA-oriented privacy policy and opt-in cookie consent, with consent-gated GA4 lead tracking.",
      "Cut Netlify deploy cost ~5x by batching releases.",
    ],
    tech: [
      "React 19",
      "React Router 7",
      "Vite 7",
      "Tailwind 4",
      "Netlify",
      "GA4",
      "JSON-LD",
    ],
    link: { href: "https://agastyaheatingcooling.ca", label: "Visit the site" },
  },
  {
    company: "McKesson Canada",
    title: "Porter",
    type: "On-call contract · Self-initiated automation",
    start: "Oct 2024",
    end: "Present",
    location: "Mississauga, ON",
    summary:
      "My job is porter. When I saw my team lead spending days on monthly staff schedules, I automated it on my own initiative.",
    highlights: [
      "Built three Power Automate + Office Scripts (TypeScript) flows that cut monthly staff scheduling from days to minutes.",
      "Wrote calendar math that generates the right weekly and weekend tabs for any month, with idempotent cleanup so re-runs never duplicate data.",
      "Event-driven flow routes Microsoft Forms absence submissions to the right tab and cell, highlighting changes for managers.",
      "Fixed Excel file-lock (HTTP 423) errors under simultaneous submissions with concurrency control, and documented the fix for handoff.",
    ],
    tech: [
      "Power Automate",
      "Office Scripts",
      "TypeScript",
      "Excel Online",
      "Microsoft Forms",
    ],
  },
];
