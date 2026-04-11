import Link from "next/link";
import { notFound } from "next/navigation";

import { requireAdmin } from "@/lib/admin/require-admin";
import { BlogPostForm } from "@/components/admin/blog-post-form";
import { Button } from "@/components/ui/button";
import prisma from "@/lib/prisma";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { id },
    select: { title: true },
  });
  return { title: post ? `${post.title} · Admin` : "Post · Admin" };
}

export default async function AdminEditBlogPostPage({ params }: Props) {
  await requireAdmin();
  const { id } = await params;

  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Button variant="ghost" size="sm" className="-ml-2 mb-2" asChild>
          <Link href="/admin/blog">← All posts</Link>
        </Button>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Edit post
        </h1>
      </div>
      <BlogPostForm
        postId={post.id}
        defaultValues={{
          slug: post.slug,
          title: post.title,
          date: post.date,
          excerpt: post.excerpt,
          body: post.body,
          published: post.published,
          bannerImageUrl: post.bannerImageUrl,
        }}
      />
    </div>
  );
}
