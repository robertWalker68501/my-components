import { z } from "zod";

export const blogPostFormSchema = z.object({
  id: z.string().optional(),
  slug: z
    .string()
    .min(1)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase kebab-case (e.g. my-post)",
    ),
  title: z.string().min(1, "Title is required"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD"),
  excerpt: z.string().min(1, "Excerpt is required"),
  body: z.string(),
  published: z.boolean(),
  /** Public banner image URL, or null if none. Client always sends an explicit value after save. */
  bannerImageUrl: z.union([z.string().url(), z.null()]),
});

export type BlogPostFormValues = z.infer<typeof blogPostFormSchema>;
