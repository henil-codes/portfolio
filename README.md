# henilkumar.com

Personal portfolio and blog of Henilkumar Patel — built with [Astro](https://astro.build), TypeScript and plain CSS.

🌐 **Live:** https://henilkumar.com

## Stack

| | |
|---|---|
| Framework | Astro 7 (static output), TypeScript strict |
| Interactivity | React islands (contact form) |
| Styling | Plain CSS + custom properties (`src/styles/tokens.css`) |
| Content | Astro content collections — blog (MDX), projects (Markdown) |
| Fonts | Figtree, JetBrains Mono (self-hosted via Fontsource) |
| Icons | Phosphor via `astro-icon` |
| Comments | Giscus (GitHub Discussions) |
| Hosting | Cloudflare Pages |

## Getting started

Requires **Node 22+**.

```bash
git clone git@github.com:henil-codes/portfolio.git
cd portfolio
npm install
npm run dev        # http://localhost:4321
```

### Environment variables

Copy the example below into a `.env` file in the project root (it's gitignored):

```bash
PUBLIC_WEB3FORMS_KEY=your-web3forms-access-key
```

Get a free key at [web3forms.com](https://web3forms.com). Contact form submissions are emailed to the address the key was created with. In production, set the same variable in the Cloudflare Pages project settings.

## Scripts

| Command | Action |
|---|---|
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Build the production site to `./dist/` |
| `npm run preview` | Preview the production build locally |
| `npx astro check` | Type-check `.astro` and `.ts` files |

## Project structure

```text
src/
  components/      UI primitives, page sections, React islands, Header/Footer
  content/
    blog/          blog posts (.mdx)
    projects/      featured + more projects (.md)
  data/            site config (name, nav, socials), experience, skills
  layouts/         BaseLayout, BlogPostLayout
  pages/           routes: /, /blog, /blog/[slug], /rss.xml, 404
  styles/          tokens.css (design tokens), global.css
public/            henilkumar_patel_resume.pdf, favicon, OG image, static images
```

## Writing a blog post

1. Create `src/content/blog/<slug>.mdx`:

   ```mdx
   ---
   title: "Post title"
   description: "One-line summary for the list page and SEO"
   pubDate: 2026-12-10
   tags: ["astro"]
   draft: true
   ---

   Write in Markdown. MDX components work too.
   ```

2. Preview with `npm run dev` at `/blog/<slug>`. Drafts show in dev (marked "Draft") but are excluded from the production build, RSS and sitemap.
3. Set `draft: false`, commit and push — the site redeploys automatically.

Optional frontmatter: `updatedDate`, `heroImage` (path to an image in `src/assets/`) with a required `heroImageAlt`. Comments are handled by Giscus (GitHub Discussions on this repo).

Frontmatter is validated at build time; a missing or invalid field fails the build.

## Adding a project

Create `src/content/projects/<slug>.md` with `kind: featured` (large card) or `kind: more` (compact row), an `order` number for sorting, a one-line `pitch`, `tech` tags and 1–4 `highlights`. Add `team: { size, role }` for team projects. The schema in `src/content.config.ts` validates every field at build time.

## Updating site info

Name, navigation, social links and the resume path live in `src/data/site.ts`. To update the resume, replace `public/henilkumar_patel_resume.pdf` (keep the filename, or update `resume` in `site.ts`).

## Deployment

Pushing to `main` triggers a Cloudflare Pages build (`npm run build`, output `dist/`). The custom domain `henilkumar.com` is registered at Namecheap with DNS on Cloudflare. `www` redirects to the apex via a Cloudflare Bulk Redirect. `contact@henilkumar.com` uses Cloudflare Email Routing. Set `PUBLIC_WEB3FORMS_KEY` in the Pages project's environment variables.
