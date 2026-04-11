import type { ReactNode } from "react";

import { Separator } from "@/components/ui/separator";

const blocks: { title: string; body: ReactNode }[] = [
  {
    title: "Category",
    body: (
      <>
        <p>
          Chooses which group this entry appears under on the public{" "}
          <span className="text-foreground">/components</span> page (e.g.
          Forms, Layout &amp; chrome). It only affects catalog grouping, not
          imports or routes.
        </p>
      </>
    ),
  },
  {
    title: "Display name",
    body: (
      <>
        <p>
          The human-readable title on catalog cards and at the top of the
          component detail page. Often matches the main export name, such as{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
            FormFieldControl
          </code>
          .
        </p>
      </>
    ),
  },
  {
    title: "URL slug",
    body: (
      <>
        <p>
          Must be <strong>lowercase kebab-case</strong> (letters, numbers,
          hyphens). It becomes{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
            /components/your-slug
          </code>{" "}
          and, for iframe previews,{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
            /preview/your-slug
          </code>
          . Slugs must be <strong>unique</strong>; changing a slug later breaks
          old bookmarks.
        </p>
      </>
    ),
  },
  {
    title: "Import path",
    body: (
      <>
        <p>
          The path string shown in docs and copy-paste examples, e.g.{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
            @/components/forms/FormFieldControl
          </code>
          . This project does not verify that the file exists—keep it accurate
          so imports work when people copy from the catalog.
        </p>
      </>
    ),
  },
  {
    title: "Description",
    body: (
      <>
        <p>
          One or two sentences for the catalog card and the blurb under the
          title on the detail page. Plain text; aim for clarity over marketing
          fluff.
        </p>
      </>
    ),
  },
  {
    title: "Preview mode",
    body: (
      <>
        <p className="mb-2">
          <strong>Inline</strong> — The live demo is embedded directly on the
          component detail page. You must add a matching branch in{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
            components/component-docs/inline-preview.tsx
          </code>{" "}
          (and usually a small preview component) or the preview area will be
          empty.
        </p>
        <p>
          <strong>Iframe</strong> — The detail page embeds{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
            /preview/[slug]
          </code>
          . Use for full-width sections (headers, footers, marketing blocks)
          that need the real page width.
        </p>
      </>
    ),
  },
  {
    title: "Iframe height (px)",
    body: (
      <>
        <p>
          Only applies when preview mode is <strong>Iframe</strong>. Sets the
          iframe height on the detail page so the demo is not clipped. Adjust
          if content scrolls awkwardly or has too much empty space.
        </p>
      </>
    ),
  },
];

export function CatalogItemFormInstructions() {
  return (
    <div
      className="rounded-xl border border-border/80 bg-card p-5 shadow-sm md:p-6"
      aria-labelledby="catalog-field-guide-heading"
    >
      <h2
        id="catalog-field-guide-heading"
        className="font-heading text-base font-semibold tracking-tight"
      >
        Field guide
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        What to enter for each field when adding or editing a kit catalog item.
      </p>
      <ol className="mt-6 space-y-6">
        {blocks.map((block, i) => (
          <li key={block.title}>
            {i > 0 ? <Separator className="mb-6" /> : null}
            <h3 className="text-sm font-medium text-foreground">
              {block.title}
            </h3>
            <div className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground">
              {block.body}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
