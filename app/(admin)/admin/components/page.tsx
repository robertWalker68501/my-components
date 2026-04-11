import Link from "next/link";

import { requireAdmin } from "@/lib/admin/require-admin";
import { DeleteRowButton } from "@/components/admin/delete-row-button";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import prisma from "@/lib/prisma";

export const metadata = {
  title: "Kit components · Admin",
};

export default async function AdminComponentsPage() {
  await requireAdmin();

  const categories = await prisma.kitCatalogCategory.findMany({
    orderBy: { sortOrder: "asc" },
    include: { items: { orderBy: { sortOrder: "asc" } } },
  });

  if (categories.length === 0) {
    return (
      <div className="max-w-xl space-y-4">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Kit components
        </h1>
        <p className="text-muted-foreground">
          The catalog is empty. Run{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
            npx prisma db seed
          </code>{" "}
          to copy the default categories and items from the repo into the
          database, then refresh this page.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
            Kit components
          </h1>
          <p className="mt-2 text-muted-foreground">
            These entries power{" "}
            <Link href="/components" className="text-primary underline-offset-4 hover:underline">
              /components
            </Link>{" "}
            and component detail pages.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/components/new">Add component</Link>
        </Button>
      </div>

      <div className="space-y-10">
        {categories.map((cat) => (
          <section key={cat.id} aria-labelledby={`cat-${cat.id}`}>
            <h2
              id={`cat-${cat.id}`}
              className="font-heading text-lg font-semibold tracking-tight"
            >
              {cat.title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {cat.description}
            </p>
            <div className="mt-4 overflow-x-auto rounded-lg border border-border/80">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Slug</TableHead>
                    <TableHead className="hidden md:table-cell">
                      Import path
                    </TableHead>
                    <TableHead>Preview</TableHead>
                    <TableHead className="text-end">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cat.items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>
                        <code className="text-xs">{item.slug}</code>
                      </TableCell>
                      <TableCell className="hidden max-w-[240px] truncate font-mono text-xs md:table-cell">
                        {item.importPath}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {item.preview}
                        {item.preview === "iframe" && item.iframeHeight
                          ? ` (${item.iframeHeight}px)`
                          : null}
                      </TableCell>
                      <TableCell className="text-end">
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/admin/components/${item.id}`}>
                              Edit
                            </Link>
                          </Button>
                          <DeleteRowButton
                            label="Delete"
                            itemLabel={item.name}
                            itemId={item.id}
                            resource="catalog"
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
