export type BlogPostPreview = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  /** Main article HTML/plain text; optional for legacy static posts. */
  body?: string;
  /** Hero/banner image URL when stored in the database. */
  bannerImageUrl?: string | null;
};

/** Static fallback when the database is empty or unavailable. */
export const STATIC_BLOG_POSTS: BlogPostPreview[] = [
  {
    slug: "composing-forms-with-zod",
    title: "Composing forms with Zod and react-hook-form",
    date: "2026-04-08",
    excerpt:
      "How we wire shadcn fields to schemas so validation stays in one place and errors read well in both themes.",
  },
  {
    slug: "better-auth-patterns",
    title: "Session-aware UI with Better Auth",
    date: "2026-04-02",
    excerpt:
      "Patterns for AuthButtons and UserMenu that stay consistent across marketing pages and the app shell.",
  },
  {
    slug: "theme-tokens-that-scale",
    title: "Theme tokens that scale across products",
    date: "2026-03-21",
    excerpt:
      "Keeping primary, surface, and ring colors predictable when you copy components into another codebase.",
  },
  {
    slug: "landing-page-checklist",
    title: "A small checklist for internal component sites",
    date: "2026-03-12",
    excerpt:
      "What we put on the home page so visitors understand the library in under a minute.",
  },
];

/** @deprecated Use `getLatestBlogPosts` from `@/lib/content/blog-queries`. */
export const blogPosts = STATIC_BLOG_POSTS;

export function getLatestBlogPostsStatic(count = 4): BlogPostPreview[] {
  return [...STATIC_BLOG_POSTS]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, count);
}

export function getPostBySlugStatic(
  slug: string,
): BlogPostPreview | undefined {
  return STATIC_BLOG_POSTS.find((p) => p.slug === slug);
}

export function getAllPostSlugsStatic(): string[] {
  return STATIC_BLOG_POSTS.map((p) => p.slug);
}
