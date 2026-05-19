import { z } from "zod/v4";
import { ARTICLE_STATUSES } from "@/types/blog";

export const articleSchema = z.object({
  categoryIds: z.array(z.string()).optional(),
  title: z.string().min(4, "Title must be at least 4 characters."),
  slug: z.string().optional(),
  excerpt: z
    .string()
    .max(500, "Excerpt must be 500 characters or fewer.")
    .optional(),
  content: z
    .string()
    .min(20, "Article content must be at least 20 characters."),
  status: z.enum(ARTICLE_STATUSES),
  tagIds: z.array(z.string()).optional(),
});

export type ArticleSchema = z.infer<typeof articleSchema>;
