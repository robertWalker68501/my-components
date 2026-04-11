"use server";

import { revalidatePath } from "next/cache";

import {
  catalogItemFormSchema,
  type CatalogItemFormValues,
} from "@/lib/admin/catalog-form-schema";
import { requireAdmin } from "@/lib/admin/require-admin";
import prisma from "@/lib/prisma";

export type SaveCatalogItemInput = CatalogItemFormValues;

export async function saveCatalogItem(
  input: SaveCatalogItemInput,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await requireAdmin();
    const data = catalogItemFormSchema.safeParse(input);
    if (!data.success) {
      return { ok: false, error: data.error.issues[0]?.message ?? "Invalid" };
    }
    const v = data.data;
    const iframeHeight =
      v.preview === "iframe" && v.iframeHeight != null
        ? v.iframeHeight
        : null;

    if (v.id) {
      await prisma.kitCatalogItem.update({
        where: { id: v.id },
        data: {
          categoryId: v.categoryId,
          name: v.name,
          slug: v.slug,
          importPath: v.importPath,
          description: v.description,
          preview: v.preview,
          iframeHeight,
        },
      });
    } else {
      const maxSort = await prisma.kitCatalogItem.aggregate({
        where: { categoryId: v.categoryId },
        _max: { sortOrder: true },
      });
      await prisma.kitCatalogItem.create({
        data: {
          categoryId: v.categoryId,
          name: v.name,
          slug: v.slug,
          importPath: v.importPath,
          description: v.description,
          preview: v.preview,
          iframeHeight,
          sortOrder: (maxSort._max.sortOrder ?? -1) + 1,
        },
      });
    }

    revalidatePath("/components");
    revalidatePath("/admin/components");
    revalidatePath("/preview");
    return { ok: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Save failed";
    if (msg.includes("Unique constraint")) {
      return { ok: false, error: "That slug is already in use." };
    }
    return { ok: false, error: msg };
  }
}

export async function deleteCatalogItem(
  id: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await requireAdmin();
    await prisma.kitCatalogItem.delete({ where: { id } });
    revalidatePath("/components");
    revalidatePath("/admin/components");
    revalidatePath("/preview");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not delete item." };
  }
}
