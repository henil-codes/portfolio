import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        pitch: z.string().max(160),
        kind: z.enum(["featured", "more"]),
        order: z.number(),
        year: z.number().int().optional(),
        tech: z.array(z.string()).min(1),
        highlights: z.array(z.string()).min(1).max(4),
        repo: z.url().optional(),
        live: z.url().optional(),
        liveLabel: z.string().default("Live"),
        image: image().optional(),
        imageAlt: z.string().optional(),
        team: z
          .object({
            size: z.number().int().min(2).optional(),
            role: z.string(),
          })
          .optional(),
        note: z.string().optional(),
      })
      .refine((d) => !d.image || d.imageAlt, {
        message: "imageAlt is required when image is set",
        path: ["imageAlt"],
      }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string().max(200),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false),
        heroImage: image().optional(),
        heroImageAlt: z.string().optional(),
      })
      .refine((d) => !d.heroImage || d.heroImageAlt, {
        message: "heroImageAlt is required when heroImage is set",
        path: ["heroImageAlt"],
      }),
});

export const collections = { projects, blog };
