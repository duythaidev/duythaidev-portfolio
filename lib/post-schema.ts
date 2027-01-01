import { z } from "zod";

export const postSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3)
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug chỉ gồm chữ thường, số và dấu gạch ngang"),
  title: z.string().trim().min(4).max(140),
  excerpt: z.string().trim().min(10).max(300),
  body: z.string().trim().min(20).max(20000),
  category: z.string().trim().min(2).max(40),
  tags: z.array(z.string().trim().min(1).max(30)).max(8),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "định dạng YYYY-MM-DD"),
  status: z.enum(["draft", "published"]),
  lang: z.enum(["en", "vi"]).optional().default("en"),
  updatedAt: z.string(),
  coverImage: z.string().trim().max(500).optional().default(""),
  authorName: z.string().trim().max(80).optional().default(""),
  authorUrl: z
    .union([z.string().trim().url().max(300), z.literal("")])
    .optional()
    .default(""),
  seoTitle: z.string().trim().max(160).optional().default(""),
  seoDescription: z.string().trim().max(300).optional().default(""),
  pinned: z.boolean().optional().default(false),
  relatedPostIds: z.array(z.string().trim().min(1).max(80)).max(6).optional().default([]),
  translationGroup: z.string().trim().max(80).optional().default(""),
});
