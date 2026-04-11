"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";
import { Controller, useForm, useWatch } from "react-hook-form";

import { saveBlogPost } from "@/lib/admin/blog-actions";
import {
  blogPostFormClientSchema,
  type BlogPostFormClientValues,
} from "@/lib/admin/blog-post-form-client-schema";
import { DeferredFileUploadField } from "@/components/forms/deferred-file-upload-field";
import { FormFieldControl } from "@/components/forms/FormFieldControl";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { useUploadThing } from "@/utils/uploadthing";

type Props = {
  postId?: string;
  defaultValues?: Partial<
    Pick<
      BlogPostFormClientValues,
      | "slug"
      | "title"
      | "date"
      | "excerpt"
      | "body"
      | "published"
    >
  > & { bannerImageUrl?: string | null };
};

export function BlogPostForm({ postId, defaultValues }: Props) {
  const router = useRouter();
  const [rootError, setRootError] = React.useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = React.useState<number | null>(
    null,
  );

  const initialBannerUrl = defaultValues?.bannerImageUrl ?? null;
  const initialBannerRef = React.useRef<string | null>(initialBannerUrl);

  const form = useForm<BlogPostFormClientValues>({
    resolver: zodResolver(blogPostFormClientSchema),
    defaultValues: {
      slug: defaultValues?.slug ?? "",
      title: defaultValues?.title ?? "",
      date: defaultValues?.date ?? new Date().toISOString().slice(0, 10),
      excerpt: defaultValues?.excerpt ?? "",
      body: defaultValues?.body ?? "",
      published: defaultValues?.published ?? true,
      bannerFile: undefined,
      clearBanner: false,
    },
  });

  const clearBanner = useWatch({
    control: form.control,
    name: "clearBanner",
  });

  const { startUpload, isUploading } = useUploadThing("deferredFormUpload", {
    onUploadProgress: (n) => setUploadProgress(n),
    onUploadError: () => setUploadProgress(null),
  });

  return (
    <form
      className="mx-auto max-w-2xl space-y-6"
      onSubmit={form.handleSubmit(async (values) => {
        setRootError(null);
        setUploadProgress(null);

        let bannerImageUrl: string | null = initialBannerRef.current;

        if (values.clearBanner) {
          bannerImageUrl = null;
        } else if (values.bannerFile) {
          setUploadProgress(0);
          try {
            const uploaded = await startUpload([values.bannerFile]);
            setUploadProgress(null);
            if (!uploaded?.[0]?.url) {
              setRootError("Banner upload did not return a URL. Try again.");
              return;
            }
            bannerImageUrl = uploaded[0].url;
            initialBannerRef.current = bannerImageUrl;
          } catch (e) {
            setUploadProgress(null);
            setRootError(
              e instanceof Error ? e.message : "Banner upload failed.",
            );
            return;
          }
        }

        const res = await saveBlogPost({
          slug: values.slug,
          title: values.title,
          date: values.date,
          excerpt: values.excerpt,
          body: values.body,
          published: values.published,
          id: postId ?? values.id,
          bannerImageUrl,
        });
        if (!res.ok) {
          setRootError(res.error);
          return;
        }
        router.push("/admin/blog");
        router.refresh();
      })}
    >
      <FormFieldControl
        control={form.control}
        name="title"
        type="text"
        label="Title"
      />
      <FormFieldControl
        control={form.control}
        name="slug"
        type="text"
        label="Slug"
        description="URL segment: /blog/[slug]"
      />
      <FormFieldControl
        control={form.control}
        name="date"
        type="text"
        label="Date"
        placeholder="2026-04-11"
        description="ISO date YYYY-MM-DD (used for sorting)."
      />

      <FieldGroup>
        {initialBannerUrl && !clearBanner ? (
          <div className="mb-4 overflow-hidden rounded-lg border border-border/80 bg-muted/30">
            {/* eslint-disable-next-line @next/next/no-img-element -- remote UploadThing URLs */}
            <img
              src={initialBannerUrl}
              alt=""
              className="max-h-48 w-full object-cover"
            />
            <p className="border-t border-border/60 px-3 py-2 text-xs text-muted-foreground">
              Current banner. Pick a new image below to replace it, or use
              “Remove banner”.
            </p>
          </div>
        ) : null}

        <DeferredFileUploadField
          control={form.control}
          name="bannerFile"
          label="Banner image"
          description="Optional. Shown at the top of the public post. Upload runs when you save."
          accept="image/*"
          disabled={isUploading || Boolean(clearBanner)}
          chooseFileLabel="Choose image…"
        />

        {initialBannerUrl ? (
          <Controller
            control={form.control}
            name="clearBanner"
            render={({ field }) => (
              <Field className="flex flex-row items-center justify-between rounded-lg border border-border/80 p-4">
                <div className="space-y-0.5">
                  <FieldLabel htmlFor="clearBanner">Remove banner</FieldLabel>
                  <FieldDescription>
                    Clear the banner image for this post (no replacement).
                  </FieldDescription>
                </div>
                <Switch
                  id="clearBanner"
                  checked={Boolean(field.value)}
                  onCheckedChange={(c) => {
                    field.onChange(c);
                    if (c) {
                      form.setValue("bannerFile", undefined);
                    }
                  }}
                />
              </Field>
            )}
          />
        ) : null}
      </FieldGroup>

      <FormFieldControl
        control={form.control}
        name="excerpt"
        type="textarea"
        label="Excerpt"
        rows={3}
      />
      <FormFieldControl
        control={form.control}
        name="body"
        type="textarea"
        label="Body"
        rows={12}
        description="Shown on the post page. Plain text or light HTML."
      />
      <Controller
        control={form.control}
        name="published"
        render={({ field }) => (
          <Field className="flex flex-row items-center justify-between rounded-lg border border-border/80 p-4">
            <div className="space-y-0.5">
              <FieldLabel htmlFor="published">Published</FieldLabel>
              <FieldDescription>
                Drafts stay hidden from the public blog index and post routes.
              </FieldDescription>
            </div>
            <Switch
              id="published"
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          </Field>
        )}
      />

      {isUploading && typeof uploadProgress === "number" ? (
        <Progress value={uploadProgress} className="h-1.5" />
      ) : null}

      {rootError ? (
        <p className="text-destructive text-sm" role="alert">
          {rootError}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button
          type="submit"
          disabled={form.formState.isSubmitting || isUploading}
        >
          {form.formState.isSubmitting || isUploading ? (
            <>
              <Spinner className="size-4" />
              {isUploading ? "Uploading banner…" : "Saving…"}
            </>
          ) : (
            "Save"
          )}
        </Button>
        <Button type="button" variant="outline" asChild>
          <Link href="/admin/blog">Cancel</Link>
        </Button>
      </div>
    </form>
  );
}
