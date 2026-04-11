import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  getAllPostSlugs,
  getPostBySlug,
} from "@/lib/content/blog-queries";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug: string) => ({ slug }));
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="flex flex-1 flex-col">
      {post.bannerImageUrl ? (
        <div className="relative aspect-video w-full max-h-[min(40vh,28rem)] overflow-hidden border-b border-border/60 bg-muted">
          <Image
            src={post.bannerImageUrl}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
            priority
            unoptimized
          />
        </div>
      ) : null}
      <div className="border-b border-border/60 bg-muted/20 py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Button variant="ghost" size="sm" className="-ml-2 mb-6" asChild>
            <Link href="/blog">← All posts</Link>
          </Button>
          <time
            dateTime={post.date}
            className="text-sm text-muted-foreground"
          >
            {formatDate(post.date)}
          </time>
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl flex-1 px-4 py-12 sm:px-6">
        <div className="max-w-2xl whitespace-pre-wrap leading-relaxed text-muted-foreground">
          {post.body}
        </div>
      </div>
    </article>
  );
}
