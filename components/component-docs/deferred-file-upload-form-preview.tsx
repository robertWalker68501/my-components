"use client";

import * as React from "react";

import { DeferredFileUploadForm } from "@/components/forms/deferred-file-upload-form";

export function DeferredFileUploadFormPreview() {
  const [last, setLast] = React.useState<{
    name: string;
    url: string;
  } | null>(null);

  return (
    <div className="mx-auto w-full max-w-lg space-y-4">
      <DeferredFileUploadForm
        imageOnly
        className="shadow-none"
        onUploaded={({ url, name }) => setLast({ name, url })}
      />
      {last ? (
        <p className="break-all rounded-lg border border-border/80 bg-background/80 px-3 py-2 font-mono text-xs text-muted-foreground">
          <span className="font-sans font-medium text-foreground">
            Last result:{" "}
          </span>
          {last.name} — {last.url}
        </p>
      ) : null}
    </div>
  );
}
