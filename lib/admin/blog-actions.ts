"use server";

import { revalidatePath } from "next/cache";

import {
  blogPostFormSchema,
  type BlogPostFormValues,
} from "@/lib/admin/blog-form-schema";
import { requireAdmin } from "@/lib/admin/require-admin";
import prisma from "@/lib/prisma";

export type SaveBlogPostInput = BlogPostFormValues;

export async function saveBlogPost(
  input: SaveBlogPostInput,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await requireAdmin();
    const data = blogPostFormSchema.safeParse(input);
    if (!data.success) {
      return { ok: false, error: data.error.issues[0]?.message ?? "Invalid" };
    }
    const v = data.data;

    if (v.id) {
      const existing = await prisma.blogPost.findUnique({
        where: { id: v.id },
      });
      if (!existing) return { ok: false, error: "Post not found." };
      if (existing.slug !== v.slug) {
        const taken = await prisma.blogPost.findUnique({
          where: { slug: v.slug },
        });
        if (taken) return { ok: false, error: "That slug is already in use." };
      }
      await prisma.blogPost.update({
        where: { id: v.id },
        data: {
          slug: v.slug,
          title: v.title,
          date: v.date,
          excerpt: v.excerpt,
          body: v.body,
          published: v.published,
          bannerImageUrl: v.bannerImageUrl,
        },
      });
    } else {
      await prisma.blogPost.create({
        data: {
          slug: v.slug,
          title: v.title,
          date: v.date,
          excerpt: v.excerpt,
          body: v.body,
          published: v.published,
          bannerImageUrl: v.bannerImageUrl ?? null,
        },
      });
    }

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${v.slug}`);
    revalidatePath("/admin/blog");
    return { ok: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Save failed";
    if (msg.includes("Unique constraint")) {
      return { ok: false, error: "That slug is already in use." };
    }
    return { ok: false, error: msg };
  }
}

export async function deleteBlogPost(
  id: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await requireAdmin();
    await prisma.blogPost.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath("/admin/blog");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not delete post." };
  }
}
