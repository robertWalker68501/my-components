import { z } from "zod";

export const catalogItemFormSchema = z
  .object({
    id: z.string().optional(),
    categoryId: z.string().min(1, "Category is required"),
    name: z.string().min(1, "Name is required"),
    slug: z
      .string()
      .min(1)
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Use lowercase kebab-case (e.g. my-component)",
      ),
    importPath: z.string().min(1, "Import path is required"),
    description: z.string().min(1, "Description is required"),
    preview: z.enum(["inline", "iframe"]),
    iframeHeight: z.number().int().positive().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.preview === "iframe") {
      const h = data.iframeHeight;
      if (h == null || h < 1) {
        ctx.addIssue({
          code: "custom",
          path: ["iframeHeight"],
          message: "Iframe previews need a height in pixels.",
        });
      }
    }
  });

export type CatalogItemFormValues = z.infer<typeof catalogItemFormSchema>;
