import { z } from "zod";

const DEFAULT_MAX_BYTES = 8 * 1024 * 1024;

export type DeferredUploadFileSchemaOptions = {
  /** Defaults to 8MB (matches `deferredFormUpload` blob limit). */
  maxBytes?: number;
  requiredMessage?: string;
  /** If true, refine to image/* MIME types (client should set accept="image/*"). */
  imageOnly?: boolean;
};

/**
 * Zod schema for a pending `File` held in react-hook-form until the parent
 * submits and calls `startUpload([file])`.
 */
export function deferredUploadFileSchema(
  options?: DeferredUploadFileSchemaOptions,
) {
  const maxBytes = options?.maxBytes ?? DEFAULT_MAX_BYTES;
  const mb = Math.max(1, Math.floor(maxBytes / 1024 / 1024));

  let schema = z.custom<File>(
    (val): val is File =>
      typeof File !== "undefined" && val instanceof File,
    {
      message: options?.requiredMessage ?? "Select a file",
    },
  ).refine((file) => file.size <= maxBytes, `File must be ${mb}MB or smaller`);

  if (options?.imageOnly) {
    schema = schema.refine(
      (file) => file.type.startsWith("image/"),
      "Choose an image file",
    );
  }

  return schema;
}
