import Link from "next/link";
import { notFound } from "next/navigation";

import { requireAdmin } from "@/lib/admin/require-admin";
import { CatalogItemForm } from "@/components/admin/catalog-item-form";
import { CatalogItemFormInstructions } from "@/components/admin/catalog-item-form-instructions";
import { Button } from "@/components/ui/button";
import prisma from "@/lib/prisma";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const item = await prisma.kitCatalogItem.findUnique({
    where: { id },
    select: { name: true },
  });
  return { title: item ? `${item.name} · Admin` : "Component · Admin" };
}

export default async function AdminEditComponentPage({ params }: Props) {
  await requireAdmin();
  const { id } = await params;

  const [item, categories] = await Promise.all([
    prisma.kitCatalogItem.findUnique({ where: { id } }),
    prisma.kitCatalogCategory.findMany({
      orderBy: { sortOrder: "asc" },
      select: { id: true, title: true },
    }),
  ]);

  if (!item || categories.length === 0) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Button variant="ghost" size="sm" className="-ml-2 mb-2" asChild>
          <Link href="/admin/components">← All components</Link>
        </Button>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Edit {item.name}
        </h1>
      </div>
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-12 xl:gap-16">
        <div className="min-w-0">
          <CatalogItemForm
            categories={categories}
            itemId={item.id}
            defaultValues={{
              categoryId: item.categoryId,
              name: item.name,
              slug: item.slug,
              importPath: item.importPath,
              description: item.description,
              preview: item.preview as "inline" | "iframe",
              iframeHeight: item.iframeHeight ?? undefined,
            }}
          />
        </div>
        <aside className="min-w-0 lg:sticky lg:top-8">
          <CatalogItemFormInstructions />
        </aside>
      </div>
    </div>
  );
}
