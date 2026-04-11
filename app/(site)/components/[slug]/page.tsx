import Link from "next/link";
import { notFound } from "next/navigation";

import { InlinePreview } from "@/components/component-docs/inline-preview";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  getKitItemBySlug,
  getKitSlugs,
} from "@/lib/content/catalog-queries";
import { componentDocumentation } from "@/lib/content/component-documentation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getKitSlugs();
  return slugs.map((slug: string) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = await getKitItemBySlug(slug);
  if (!item) return { title: "Not found" };
  return {
    title: item.name,
    description: item.description,
  };
}

export default async function ComponentDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = await getKitItemBySlug(slug);
  if (!item) notFound();

  const docs = componentDocumentation[slug] ?? {
    overview: [item.description],
    usageExample: `import { ${item.name.replace(/\s/g, "")} } from "${item.importPath}";`,
  };

  const iframeHeight = item.iframeHeight ?? 400;

  return (
    <div className="flex flex-1 flex-col">
      <div className="border-b border-border/60 bg-muted/20 py-10 sm:py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Button variant="ghost" size="sm" className="-ml-2 mb-4" asChild>
            <Link href="/components">← All components</Link>
          </Button>
          <p className="font-heading text-xs font-medium uppercase tracking-wider text-primary">
            Kit component
          </p>
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            {item.name}
          </h1>
          <p className="mt-3 text-muted-foreground">{item.description}</p>
          <code className="mt-4 block w-full overflow-x-auto rounded-lg border border-border/80 bg-background/80 px-3 py-2 font-mono text-xs text-muted-foreground">
            {item.importPath}
          </code>
        </div>
      </div>

      <div className="mx-auto w-full max-w-3xl flex-1 space-y-12 px-4 py-12 sm:px-6">
        <section aria-labelledby="overview-heading">
          <h2
            id="overview-heading"
            className="font-heading text-lg font-semibold tracking-tight"
          >
            Overview
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
            {docs.overview.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </section>

        {docs.whenToUse && docs.whenToUse.length > 0 ? (
          <section aria-labelledby="when-heading">
            <h2
              id="when-heading"
              className="font-heading text-lg font-semibold tracking-tight"
            >
              When to use it
            </h2>
            <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-muted-foreground">
              {docs.whenToUse.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <section aria-labelledby="preview-heading">
          <h2
            id="preview-heading"
            className="font-heading text-lg font-semibold tracking-tight"
          >
            In the browser
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Live preview using your theme tokens (light/dark).
          </p>
          <div className="mt-6">
            {item.preview === "iframe" ? (
              <iframe
                title={`${item.name} preview`}
                src={`/preview/${item.slug}`}
                className="w-full rounded-xl border border-border bg-muted/20"
                style={{ height: iframeHeight }}
              />
            ) : (
              <div className="rounded-xl border border-border bg-muted/20 p-6">
                <InlinePreview slug={item.slug} />
              </div>
            )}
          </div>
        </section>

        <Separator />

        <section aria-labelledby="usage-heading">
          <h2
            id="usage-heading"
            className="font-heading text-lg font-semibold tracking-tight"
          >
            Usage
          </h2>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-border/80 bg-muted/40 p-4 text-xs leading-relaxed">
            <code>{docs.usageExample}</code>
          </pre>
        </section>

        {docs.propsOrApi && docs.propsOrApi.length > 0 ? (
          <section aria-labelledby="api-heading">
            <h2
              id="api-heading"
              className="font-heading text-lg font-semibold tracking-tight"
            >
              API notes
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {docs.propsOrApi.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}
