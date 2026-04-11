import Link from "next/link";

import { DeferredFileUploadFormPreview } from "@/components/component-docs/deferred-file-upload-form-preview";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Deferred file upload demo",
  description:
    "Try the deferred UploadThing form: preview locally, upload on submit.",
};

export default function DeferredFileUploadDemoPage() {
  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
      <Button variant="ghost" size="sm" className="-ml-2 mb-6" asChild>
        <Link href="/components/deferred-file-upload-form">
          ← DeferredFileUploadForm docs
        </Link>
      </Button>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">
        Deferred file upload
      </h1>
      <p className="mt-3 text-muted-foreground">
        Choose an image to see an instant preview. The file is sent to
        UploadThing only after you click{" "}
        <span className="font-medium text-foreground">Submit &amp; upload</span>
        . Requires valid UploadThing env vars.
      </p>
      <div className="mt-10">
        <DeferredFileUploadFormPreview />
      </div>
    </div>
  );
}
