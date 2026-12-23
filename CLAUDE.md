# CLAUDE.md — henilkumar.com portfolio

## How we work (read first)

- **Claude may only create/edit `CLAUDE.md`, `README.md` and content files under `src/content/**`** (project `.md`, blog `.mdx`). Every other file — code, styles, config, `src/data/*.ts` — is written by hand by the owner.
- Content files Claude writes must pass `npx astro check`. Blog posts Claude drafts always start as `draft: true`; the owner rewrites them in their own voice and publishes. Claude never commits or pushes.
- Keep `README.md` in sync when stack, scripts, structure or content workflow change.
- Claude's job: explain, plan, and provide code snippets with the exact file path they belong in. Keep snippets small and focused on one step; say *why* when a choice isn't obvious.
- Before suggesting code, check it fits the decisions below. If a decision needs to change, propose updating this file first — avoid churn in the codebase.
- Owner knows TypeScript and React. Prefer TypeScript everywhere; use React only where interactivity is needed (islands).
- The tech recommendation in `CLAUDE.local.md` §7 (React Router 7 + Tailwind + Vercel) is **superseded** by the Decisions table below — owner chose to keep Astro.
- **Content source of truth: `CLAUDE.local.md`** (gitignored — personal details, project facts, real metrics, wording rules). Read it before writing any copy. Never copy its private notes into committed files.

## Content rules (public summary — details in `CLAUDE.local.md`)

- Never invent projects, metrics, employers, skills, testimonials, client logos or years of experience. If it isn't in `CLAUDE.local.md`, ask.
- No phone number or home address on the site. Contact = email, LinkedIn, GitHub.
- Skills are grouped lists — no percentage bars or star ratings.
- Team projects are labelled as team projects with the owner's actual contributions.
- Honest design: no dark patterns, no fake reviews, real numbers only.

## Decisions (locked)

| Area | Choice |
|---|---|
| Framework | **Astro 7**, TypeScript `strict`, Node ≥ 22. `AGENTS.md` (Astro-generated) has dev-server + docs notes |
| Interactivity | React islands via `@astrojs/react` — only for interactive bits (contact form, later theme toggle). Everything else is `.astro` |
| Styling | **Plain CSS + CSS custom properties** (no Tailwind). Tokens in `src/styles/tokens.css` |
| Content | Astro **content collections**: `blog` (MDX) and `projects` (Markdown) |
| Blog | `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap` |
| Fonts | Self-hosted via Fontsource: **Figtree** (UI/body), **JetBrains Mono** (labels, tags, code) |
| Icons | **Phosphor** via `astro-icon` + `@iconify-json/ph` (React islands may use `@phosphor-icons/react`) |
| Contact form | Web3Forms (no backend), React island `ContactForm.tsx` styled with a CSS module. Key in `PUBLIC_WEB3FORMS_KEY`, declared via `astro:env` schema (build fails if missing). Errors are always shown with an email fallback — never fail silently |
| Blog comments | **Giscus** (GitHub Discussions, category "Blog comments", Announcement format) via `src/components/Comments.astro` in `BlogPostLayout`. Mapping = `specific` with `data-term={slug}` so threads are keyed by slug (stable for the future Postgres import). Site stays fully static |
| Hosting | **Cloudflare Pages**, auto-deploy from GitHub (`npm run build` → `dist/`). `PUBLIC_WEB3FORMS_KEY` set in Pages env vars |
| Domain & DNS | `henilkumar.com` registered at Namecheap, **DNS on Cloudflare** (done Dec 2026). Apex + `www` are Pages custom domains; `www` → apex via a **Bulk Redirect** (301, path + query preserved). Records that must stay **DNS only**: `bus` CNAME → Vercel (travel-bookings) and its Resend records `send.bus`, `rsend.bus` (CNAME) + `resend._domainkey.bus` (TXT). Cloudflare's import scan missed all of these — check by hand on any DNS change |
| Email | Public address **`contact@henilkumar.com`** (in `site.ts`) via **Cloudflare Email Routing** → personal Gmail. Receive-only; replies come from Gmail. Only one SPF record allowed at the apex (`include:_spf.mx.cloudflare.net`) |
| Package manager | npm |
| Repo | **Public** GitHub repo (required by Giscus; also visible to recruiters). Never commit secrets — use `.env` (gitignored) and host env vars |

## Scope

**v1 (now)**
- Single-page home (`/`) with sections in order: **Hero → Projects → Experience → Skills → About → Contact** (projects first for recruiters; About includes the McKesson automation story), plus header nav (anchor links) and footer.
- **Resume download**: `public/henilkumar_patel_resume.pdf` (path in `site.ts`), linked from Hero and header.
- **Projects**: 2 featured projects (large cards: Travel Bookings, Wreckfield) + a "More projects" list (team/college projects, compact cards). Driven by the `projects` collection. Final list pending owner's confirmation.
- **Blog**: `/blog` (list) and `/blog/[slug]` (post) + `/rss.xml`. Home stays one page; the blog is the only multi-page part.
- SEO basics: `<title>`, meta description, Open Graph image, sitemap, JSON-LD `Person` schema, `404` page.
- Targets: Lighthouse 90+, mobile-first, WebP/lazy images, no heavy animation libraries.

**Later (do not build yet, but don't block them)**
- Dark mode (v2) — that's why all colors go through semantic tokens.
- Testimonials section — data in `src/data/testimonials.ts`, section slots between Experience and Skills.
- Project detail pages `/projects/[slug]` — collection already supports it.
- Self-hosted comments to replace Giscus: **Neon Postgres + Drizzle ORM**, Astro server endpoints (Cloudflare adapter, hybrid rendering), **Cloudflare Turnstile** for spam, moderation queue. Must be a drop-in swap of `Comments.astro` with the same props (`slug`, `title`) — nothing else in the blog should change. Plan a one-time import of existing Giscus comments from GitHub Discussions.

## Design language (inspired by Codecademy's style — not a copy of its brand)

- Bold, high-contrast, slightly "brutalist": square-ish corners, solid borders, **hard offset shadows** that shift on hover.
- Dark navy text on cream/white sections, one loud accent (yellow) and one secondary (purple).
- Mono, uppercase, small labels for metadata ("PROJECT · TYPESCRIPT · 2025"), like course stat chips.
- Generous whitespace, big headline in Hero, alternating section backgrounds (white / cream).

### Tokens (`src/styles/tokens.css`)

Use semantic names only in components (never raw hex) so dark mode is a token swap later.

```css
:root {
  /* palette (raw) */
  --navy-900: #10162f;
  --cream-100: #fff0e5;
  --white: #ffffff;
  --yellow-400: #ffd300;
  --purple-600: #3a10e5;
  --gray-600: #5d6170;
  --red-700: #b3261e;
  --green-700: #1b6b3a;

  /* semantic */
  --color-bg: var(--white);
  --color-bg-alt: var(--cream-100);
  --color-text: var(--navy-900);
  --color-text-muted: var(--gray-600);
  --color-border: var(--navy-900);
  --color-accent: var(--yellow-400);
  --color-accent-2: var(--purple-600);
  --color-on-accent: var(--navy-900);
  --color-inverse-bg: var(--navy-900);   /* footer, dark bands */
  --color-inverse-text: var(--cream-100);
  --color-danger: var(--red-700);        /* form errors */
  --color-success: var(--green-700);     /* form success */

  /* type */
  --font-sans: "Figtree Variable", system-ui, sans-serif;
  --font-mono: "JetBrains Mono Variable", ui-monospace, monospace;

  /* shape */
  --radius: 2px;
  --border: 2px solid var(--color-border);
  --shadow-hard: 4px 4px 0 var(--color-border);
  --shadow-hard-hover: 6px 6px 0 var(--color-border);
  --transition: 120ms ease-out;

  /* layout */
  --container: 1120px;
  --space-section: clamp(4rem, 8vw, 7rem);
  --header-h: 4.5rem;
}
```

## Folder structure

```
src/
  components/
    ui/            Button.astro, Card.astro, Tag.astro, SectionHeading.astro
    sections/      Hero, About, Projects, Experience, Skills, Contact (.astro)
    islands/       ContactForm.tsx   (React, client:visible)
    Header.astro, Footer.astro, ProjectCard.astro (featured), ProjectRow.astro (more projects)
    Comments.astro   # Giscus now; Postgres-backed later (same props)
  content/
    blog/          *.mdx
    projects/      *.md
  content.config.ts   # collection schemas (zod)
  data/          site.ts (name, links, socials, GISCUS config), experience.ts, skills.ts
  lib/           blog.ts (getPublishedPosts, formatDate, readingTime)
  layouts/       BaseLayout.astro, BlogPostLayout.astro
  pages/         index.astro, blog/index.astro, blog/[...slug].astro, rss.xml.ts, 404.astro
  styles/        tokens.css, global.css
public/          henilkumar_patel_resume.pdf, favicon.svg, og.png, images/
```

### Collection schemas (intended)

- `projects`: `title`, `pitch` (one line), `kind: "featured" | "more"`, `order`, `tech: string[]`, `highlights: string[]` (1–4), `repo?`, `live?`, `liveLabel` (default "Live"), `image?` + `imageAlt` (required with image), `team?: { size?, role }` (shows "Team of N" or just "Team project"), `note?`. Markdown body reserved for future case-study pages.
- `blog`: `title`, `description` (≤200), `pubDate`, `updatedDate?`, `tags: string[]` (default []), `draft: boolean` (default false; drafts visible in dev, excluded from pages/RSS/sitemap in production via `getPublishedPosts()`), `heroImage?` + `heroImageAlt` (required with image). Files: `.md` or `.mdx`; slug = filename.

## Conventions

- Components: PascalCase files; props typed with an `interface Props`.
- Section components own their `<section id="...">` (ids: `projects`, `experience`, `skills`, `about`, `contact`) for header anchor links.
- Component-scoped `<style>` in `.astro` files; global resets/typography only in `global.css`.
- Accessibility: visible focus styles, `alt` on all images, color contrast ≥ 4.5:1, respect `prefers-reduced-motion` for hover shifts.
- Images via `astro:assets` `<Image />`.
- All site-wide text/links (name, nav, socials, resume path) live in `src/data/site.ts` — never hard-code them in components.
- Header nav uses `/#id` (not `#id`) so links work from blog pages too.

## Commands

- `npm run dev` — local dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the build

## Build roadmap

Progress: **v1 complete** — steps 1–8 ✅ (live at https://henilkumar.com, Lighthouse 100 ×4 on / and /blog). Next: owner rewrites + publishes the first blog post; then items under "Later".

1. Scaffold Astro (TS strict), add integrations (react, mdx, sitemap), fonts, icons.
2. Tokens + global CSS + BaseLayout + Header/Footer.
3. Hero (with resume button) → About.
4. Projects collection + featured cards + coursework list.
5. Experience → Skills → Contact (React island + Web3Forms).
6. Blog collection, list page, post layout, RSS, Giscus comments (needs public GitHub repo with Discussions enabled + Giscus app installed).
7. SEO/OG (meta fixes, `og.png` 1200×630, JSON-LD `Person` on home + `BlogPosting` on posts via a `head` slot in BaseLayout), "HP" favicon, `404.astro`, Lighthouse pass (production build, mobile).
8. Deploy to Cloudflare Pages (a **Pages** project, not a Worker — no deploy command), move DNS to Cloudflare, Email Routing, `www` → apex redirect.

