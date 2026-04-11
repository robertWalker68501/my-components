import { z } from "zod";

import { blogPostFormSchema } from "@/lib/admin/blog-form-schema";
import { deferredUploadFileSchema } from "@/lib/zod/deferred-upload-file";

/** Client-only fields; `bannerImageUrl` is computed on submit and validated with `blogPostFormSchema`. */
export const blogPostFormClientSchema = blogPostFormSchema
  .omit({ bannerImageUrl: true })
  .extend({
    bannerFile: deferredUploadFileSchema({
      imageOnly: true,
      maxBytes: 4 * 1024 * 1024,
    }).optional(),
    clearBanner: z.boolean().optional(),
  });

export type BlogPostFormClientValues = z.infer<typeof blogPostFormClientSchema>;
