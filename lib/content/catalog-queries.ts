import type { Prisma } from "@/app/generated/prisma/client";
import prisma from "@/lib/prisma";

import type { CatalogCategory, CatalogItem, PreviewDisplay } from "./component-catalog";

type CatalogCategoryRow = Prisma.KitCatalogCategoryGetPayload<{
  include: { items: true };
}>;
import { STATIC_KIT_CATEGORIES } from "./component-catalog";

function mapDbCategories(rows: CatalogCategoryRow[]): CatalogCategory[] {
  return rows.map((c) => ({
    id: c.slug,
    title: c.title,
    description: c.description,
    items: c.items.map((i) => ({
      name: i.name,
      slug: i.slug,
      importPath: i.importPath,
      description: i.description,
      preview: i.preview as PreviewDisplay,
      iframeHeight: i.iframeHeight ?? undefined,
    })),
  }));
}

export async function getKitCategories(): Promise<CatalogCategory[]> {
  try {
    const count = await prisma.kitCatalogCategory.count();
    if (count === 0) return STATIC_KIT_CATEGORIES;
    const rows = await prisma.kitCatalogCategory.findMany({
      orderBy: { sortOrder: "asc" },
      include: { items: { orderBy: { sortOrder: "asc" } } },
    });
    return mapDbCategories(rows);
  } catch {
    return STATIC_KIT_CATEGORIES;
  }
}

export async function getAllKitItems(): Promise<CatalogItem[]> {
  const cats = await getKitCategories();
  return cats.flatMap((c) => c.items);
}

export async function getKitItemBySlug(
  slug: string,
): Promise<CatalogItem | undefined> {
  try {
    const count = await prisma.kitCatalogItem.count();
    if (count === 0) {
      return STATIC_KIT_CATEGORIES.flatMap((c) => c.items).find(
        (i) => i.slug === slug,
      );
    }
    const row = await prisma.kitCatalogItem.findUnique({ where: { slug } });
    if (!row) return undefined;
    return {
      name: row.name,
      slug: row.slug,
      importPath: row.importPath,
      description: row.description,
      preview: row.preview as PreviewDisplay,
      iframeHeight: row.iframeHeight ?? undefined,
    };
  } catch {
    return STATIC_KIT_CATEGORIES.flatMap((c) => c.items).find(
      (i) => i.slug === slug,
    );
  }
}

export async function getKitSlugs(): Promise<string[]> {
  const items = await getAllKitItems();
  return items.map((i) => i.slug);
}

export async function getIframePreviewSlugs(): Promise<string[]> {
  const items = await getAllKitItems();
  return items.filter((i) => i.preview === "iframe").map((i) => i.slug);
}
