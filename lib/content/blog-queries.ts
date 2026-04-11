import prisma from "@/lib/prisma";

import type { BlogPostPreview } from "./blog-posts";
import {
  getAllPostSlugsStatic,
  getLatestBlogPostsStatic,
  getPostBySlugStatic,
  STATIC_BLOG_POSTS,
} from "./blog-posts";

const PLACEHOLDER_BODY =
  "Full article content can live here as MDX or from your CMS. The excerpt above is shared with the landing page preview.";

export async function getLatestBlogPosts(
  count = 4,
): Promise<BlogPostPreview[]> {
  try {
    const n = await prisma.blogPost.count();
    if (n === 0) return getLatestBlogPostsStatic(count);
    const rows = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { date: "desc" },
      take: count,
    });
    return rows.map((r) => ({
      slug: r.slug,
      title: r.title,
      date: r.date,
      excerpt: r.excerpt,
      body: r.body || undefined,
      bannerImageUrl: r.bannerImageUrl,
    }));
  } catch {
    return getLatestBlogPostsStatic(count);
  }
}

export async function getAllPublishedBlogPosts(): Promise<BlogPostPreview[]> {
  try {
    const n = await prisma.blogPost.count();
    if (n === 0) {
      return [...STATIC_BLOG_POSTS].sort((a, b) =>
        b.date.localeCompare(a.date),
      );
    }
    const rows = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { date: "desc" },
    });
    return rows.map((r) => ({
      slug: r.slug,
      title: r.title,
      date: r.date,
      excerpt: r.excerpt,
      body: r.body || undefined,
      bannerImageUrl: r.bannerImageUrl,
    }));
  } catch {
    return [...STATIC_BLOG_POSTS].sort((a, b) =>
      b.date.localeCompare(a.date),
    );
  }
}

export async function getPostBySlug(
  slug: string,
): Promise<(BlogPostPreview & { body: string }) | undefined> {
  try {
    const n = await prisma.blogPost.count();
    if (n === 0) {
      const s = getPostBySlugStatic(slug);
      if (!s) return undefined;
      return {
        ...s,
        body: s.body?.trim() ? s.body : PLACEHOLDER_BODY,
        bannerImageUrl: s.bannerImageUrl ?? null,
      };
    }
    const row = await prisma.blogPost.findFirst({
      where: { slug, published: true },
    });
    if (!row) return undefined;
    const body = row.body?.trim() ? row.body : PLACEHOLDER_BODY;
    return {
      slug: row.slug,
      title: row.title,
      date: row.date,
      excerpt: row.excerpt,
      body,
      bannerImageUrl: row.bannerImageUrl,
    };
  } catch {
    const s = getPostBySlugStatic(slug);
    if (!s) return undefined;
    return {
      ...s,
      body: s.body?.trim() ? s.body : PLACEHOLDER_BODY,
      bannerImageUrl: s.bannerImageUrl ?? null,
    };
  }
}

export async function getAllPostSlugs(): Promise<string[]> {
  try {
    const n = await prisma.blogPost.count();
    if (n === 0) return getAllPostSlugsStatic();
    const rows = await prisma.blogPost.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return rows.map((r) => r.slug);
  } catch {
    return getAllPostSlugsStatic();
  }
}
