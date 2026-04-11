import Link from "next/link";
import { notFound } from "next/navigation";

import { requireAdmin } from "@/lib/admin/require-admin";
import { CatalogItemForm } from "@/components/admin/catalog-item-form";
import { CatalogItemFormInstructions } from "@/components/admin/catalog-item-form-instructions";
import { Button } from "@/components/ui/button";
import prisma from "@/lib/prisma";

export const metadata = {
  title: "New component · Admin",
};

export default async function AdminNewComponentPage() {
  await requireAdmin();

  const categories = await prisma.kitCatalogCategory.findMany({
    orderBy: { sortOrder: "asc" },
    select: { id: true, title: true },
  });

  if (categories.length === 0) notFound();

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Button variant="ghost" size="sm" className="-ml-2 mb-2" asChild>
            <Link href="/admin/components">← All components</Link>
          </Button>
          <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
            Add kit component
          </h1>
          <p className="mt-2 text-muted-foreground">
            New entries appear on the public catalog after you save.
          </p>
        </div>
      </div>
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-12 xl:gap-16">
        <div className="min-w-0">
          <CatalogItemForm categories={categories} />
        </div>
        <aside className="min-w-0 lg:sticky lg:top-8">
          <CatalogItemFormInstructions />
        </aside>
      </div>
    </div>
  );
}
