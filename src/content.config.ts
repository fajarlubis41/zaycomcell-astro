import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    code: z.string().optional(),
    eyebrow: z.string().optional(),
    order: z.number().default(99),
    description: z.string(),
    summary: z.string().optional(),
    category: z.string().optional(),
    techLabel: z.string().default("Teknologi"),
    tech: z.array(z.string()),
    appType: z.string().optional(),
    purpose: z.string().optional(),
    collaboration: z.string().optional(),
    accent: z.enum(["cyan", "emerald", "amber", "violet"]).default("cyan"),
    preview: z
      .enum(["inventory", "kasir-pro-v3", "kasir-python", "skor-pencak-silat"])
      .optional(),
    previewImage: z.string().optional(),
    imageAlt: z.string().optional(),
    sidebarTitle: z.string().default("Informasi Proyek"),
    availability: z
      .object({
        badge: z.string(),
        desc: z.string(),
      })
      .optional(),
    deliverables: z.string().optional(),
    purchaseModel: z.string().optional(),
    pricingNote: z.string().optional(),
    demoUrl: z.string().url().optional(),
    demoLabel: z.string().default("Lihat Live Demo"),
    repoUrl: z.string().url().optional(),
    repoLabel: z.string().default("Source Code"),
    contactUrl: z.string().default("/#contact"),
    contactLabel: z.string().default("Hubungi Zaycomcell"),
    offer: z
      .object({
        eyebrow: z.string(),
        title: z.string(),
        desc: z.string(),
        ctaLabel: z.string(),
        ctaUrl: z.string(),
      })
      .optional(),
    relatedPost: z
      .object({
        eyebrow: z.string().default("Tutorial Terkait"),
        title: z.string(),
        desc: z.string(),
        ctaLabel: z.string(),
        ctaUrl: z.string(),
      })
      .optional(),
    note: z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().default("Teknologi"),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };