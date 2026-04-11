import Link from "next/link";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getKitCategories } from "@/lib/content/catalog-queries";
import { uiPrimitiveModules } from "@/lib/content/component-catalog";

export const metadata = {
  title: "Components",
  description:
    "Catalog of kit components, marketing sections, and shadcn UI primitives in this project.",
};

export default async function ComponentsCatalogPage() {
  const kitCategories = await getKitCategories();

  return (
    <div className="flex flex-1 flex-col">
      <div className="border-b border-border/60 bg-muted/20 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Components
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Everything in this repo you can import into screens or lift into
            another app. Click a kit component for documentation and a live
            preview. UI primitives are the shadcn/Radix set under{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              components/ui
            </code>
            .
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl flex-1 space-y-16 px-4 py-14 sm:px-6">
        {kitCategories.map((category) => (
          <section key={category.id} aria-labelledby={`cat-${category.id}`}>
            <div className="mb-6">
              <h2
                id={`cat-${category.id}`}
                className="font-heading text-xl font-semibold tracking-tight"
              >
                {category.title}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {category.description}
              </p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {category.items.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/components/${item.slug}`}
                    className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <Card className="h-full border-border/80 transition-colors group-hover:border-primary/40">
                      <CardHeader className="gap-2">
                        <CardTitle className="font-heading text-base group-hover:text-primary">
                          {item.name}
                        </CardTitle>
                        <code className="block w-full overflow-x-auto rounded-md bg-muted/80 px-2 py-1.5 font-mono text-xs text-muted-foreground">
                          {`import { ... } from "${item.importPath}"`}
                        </code>
                        <CardDescription className="text-pretty leading-relaxed">
                          {item.description}
                        </CardDescription>
                        <p className="text-xs font-medium text-primary">
                          View docs & preview →
                        </p>
                      </CardHeader>
                    </Card>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <Separator />

        <section aria-labelledby="ui-primitives-heading">
          <div className="mb-6">
            <h2
              id="ui-primitives-heading"
              className="font-heading text-xl font-semibold tracking-tight"
            >
              UI primitives
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {uiPrimitiveModules.length} modules from shadcn — import from{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                @/components/ui/&lt;name&gt;
              </code>
              . See{" "}
              <a
                href="https://ui.shadcn.com/docs/components"
                className="text-primary underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                shadcn docs
              </a>{" "}
              for usage.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {uiPrimitiveModules.map((name) => (
              <li key={name}>
                <code className="inline-block rounded-lg border border-border/80 bg-card px-2.5 py-1 font-mono text-xs text-foreground">
                  {name}
                </code>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
