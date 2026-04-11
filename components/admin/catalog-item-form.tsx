"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";
import { Controller, useForm, useWatch } from "react-hook-form";

import { saveCatalogItem } from "@/lib/admin/catalog-actions";
import {
  catalogItemFormSchema,
  type CatalogItemFormValues,
} from "@/lib/admin/catalog-form-schema";
import { FormFieldControl } from "@/components/forms/FormFieldControl";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export type CatalogCategoryOption = {
  id: string;
  title: string;
};

type Props = {
  categories: CatalogCategoryOption[];
  /** When editing, pass the Prisma row id (cuid). */
  itemId?: string;
  defaultValues?: Partial<CatalogItemFormValues>;
};

export function CatalogItemForm({ categories, itemId, defaultValues }: Props) {
  const router = useRouter();
  const [rootError, setRootError] = React.useState<string | null>(null);

  const form = useForm<CatalogItemFormValues>({
    resolver: zodResolver(catalogItemFormSchema),
    defaultValues: {
      categoryId: defaultValues?.categoryId ?? categories[0]?.id ?? "",
      name: defaultValues?.name ?? "",
      slug: defaultValues?.slug ?? "",
      importPath: defaultValues?.importPath ?? "",
      description: defaultValues?.description ?? "",
      preview: defaultValues?.preview ?? "inline",
      iframeHeight: defaultValues?.iframeHeight,
    },
  });

  const preview = useWatch({ control: form.control, name: "preview" });

  return (
    <form
      className="w-full max-w-xl space-y-6"
      onSubmit={form.handleSubmit(async (values) => {
        setRootError(null);
        const res = await saveCatalogItem({
          ...values,
          id: itemId ?? values.id,
        });
        if (!res.ok) {
          setRootError(res.error);
          return;
        }
        router.push("/admin/components");
        router.refresh();
      })}
    >
      <FormFieldControl
        control={form.control}
        name="categoryId"
        type="select"
        label="Category"
        options={categories.map((c) => ({
          label: c.title,
          value: c.id,
        }))}
      />
      <FormFieldControl
        control={form.control}
        name="name"
        type="text"
        label="Display name"
        placeholder="MyComponent"
      />
      <FormFieldControl
        control={form.control}
        name="slug"
        type="text"
        label="URL slug"
        placeholder="my-component"
        description="Used in /components/[slug]. Lowercase kebab-case."
      />
      <FormFieldControl
        control={form.control}
        name="importPath"
        type="text"
        label="Import path"
        placeholder="@/components/…"
      />
      <FormFieldControl
        control={form.control}
        name="description"
        type="textarea"
        label="Description"
        rows={4}
      />
      <FormFieldControl
        control={form.control}
        name="preview"
        type="select"
        label="Preview mode"
        options={[
          { label: "Inline (embedded on docs page)", value: "inline" },
          { label: "Iframe (/preview/[slug])", value: "iframe" },
        ]}
      />
      {preview === "iframe" ? (
        <Controller
          control={form.control}
          name="iframeHeight"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="iframeHeight">Iframe height (px)</FieldLabel>
              <FieldContent>
                <Input
                  id="iframeHeight"
                  type="number"
                  min={1}
                  value={field.value ?? ""}
                  onChange={(e) => {
                    const v = e.target.value;
                    field.onChange(v === "" ? undefined : Number(v));
                  }}
                  onBlur={field.onBlur}
                  name={field.name}
                  ref={field.ref}
                  aria-invalid={fieldState.invalid}
                />
                <FieldDescription>
                  Height of the preview iframe on the component detail page.
                </FieldDescription>
                <FieldError errors={[fieldState.error]} />
              </FieldContent>
            </Field>
          )}
        />
      ) : null}

      {rootError ? (
        <p className="text-destructive text-sm" role="alert">
          {rootError}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Saving…" : "Save"}
        </Button>
        <Button type="button" variant="outline" asChild>
          <Link href="/admin/components">Cancel</Link>
        </Button>
      </div>
    </form>
  );
}
