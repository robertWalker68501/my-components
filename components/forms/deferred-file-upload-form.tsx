"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { type DefaultValues, useForm } from "react-hook-form";
import { z } from "zod";

import { DeferredFileUploadField } from "@/components/forms/deferred-file-upload-field";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { deferredUploadFileSchema } from "@/lib/zod/deferred-upload-file";
import { cn } from "@/lib/utils";
import { useUploadThing } from "@/utils/uploadthing";

function buildSchema(imageOnly: boolean | undefined) {
  return z.object({
    file: deferredUploadFileSchema({ imageOnly: Boolean(imageOnly) }),
  });
}

type FormValues = z.infer<ReturnType<typeof buildSchema>>;

export type DeferredFileUploadFormProps = {
  className?: string;
  /** Native file input accept string; defaults to `image/*` when `imageOnly` is true. */
  accept?: string;
  /** When true, validates MIME type as an image and sets accept to `image/*`. */
  imageOnly?: boolean;
  /** Called after UploadThing finishes; use the URL in your own API / mutation. */
  onUploaded?: (result: {
    url: string;
    name: string;
    key: string;
    serverData: unknown;
  }) => void;
};

function DeferredFileUploadFormImpl({
  className,
  accept,
  imageOnly,
  onUploaded,
}: DeferredFileUploadFormProps) {
  const formSchema = React.useMemo(
    () => buildSchema(imageOnly),
    [imageOnly],
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    // File is set only after the user picks; empty object is valid initial state.
    defaultValues: {} as DefaultValues<FormValues>,
  });

  const [progress, setProgress] = React.useState<number | null>(null);
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);

  const { startUpload, isUploading } = useUploadThing("deferredFormUpload", {
    onUploadProgress: (n) => setProgress(n),
    onUploadError: () => {
      setProgress(null);
    },
  });

  const handleSubmit = form.handleSubmit(async (data) => {
    form.clearErrors("root");
    setStatusMessage(null);
    setProgress(0);
    try {
      const uploaded = await startUpload([data.file]);
      setProgress(null);
      if (!uploaded?.[0]) {
        form.setError("root", {
          message: "Upload did not return a file. Try again.",
        });
        return;
      }
      const u = uploaded[0];
      setStatusMessage(`Uploaded: ${u.name}`);
      onUploaded?.({
        url: u.url,
        name: u.name,
        key: u.key,
        serverData: u.serverData,
      });
      form.reset();
    } catch (e) {
      setProgress(null);
      form.setError("root", {
        message:
          e instanceof Error ? e.message : "Something went wrong uploading.",
      });
    }
  });

  const resolvedAccept = imageOnly ? "image/*" : accept;

  return (
    <Card className={cn("max-w-lg border-border/80", className)}>
      <CardHeader>
        <CardTitle className="font-heading text-lg">Upload</CardTitle>
        <CardDescription>
          Pick a file to see a preview. Nothing is sent until you submit.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <FieldGroup>
            <DeferredFileUploadField
              control={form.control}
              name="file"
              label="File"
              description="Images show a thumbnail; other files show name and size."
              accept={resolvedAccept}
              disabled={isUploading}
              chooseFileLabel="Browse…"
            />
          </FieldGroup>

          {form.formState.errors.root?.message ? (
            <p className="text-destructive text-sm" role="alert">
              {form.formState.errors.root.message}
            </p>
          ) : null}

          {statusMessage ? (
            <p className="text-sm text-primary">{statusMessage}</p>
          ) : null}

          {isUploading && typeof progress === "number" ? (
            <Progress value={progress} className="h-1.5" />
          ) : null}
        </CardContent>
        <CardFooter className="flex justify-end gap-2 border-t border-border/60 pt-6">
          <Button type="submit" disabled={isUploading}>
            {isUploading ? (
              <>
                <Spinner className="size-4" />
                Uploading…
              </>
            ) : (
              "Submit & upload"
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

/** Deferred file picker + submit; uploads via UploadThing on submit only. */
export function DeferredFileUploadForm(props: DeferredFileUploadFormProps) {
  return (
    <DeferredFileUploadFormImpl
      key={props.imageOnly ? "image" : "any"}
      {...props}
    />
  );
}
