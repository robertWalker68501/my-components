import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getLatestBlogPosts } from "@/lib/content/blog-queries";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

export async function BlogPreviewSection() {
  const posts = await getLatestBlogPosts(4);

  return (
    <section
      id="writing"
      className="scroll-mt-20 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Latest writing
            </h2>
            <p className="mt-4 text-muted-foreground">
              Notes on how these pieces fit together—swap in your own MDX or
              CMS when you are ready.
            </p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/blog">View all</Link>
          </Button>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <Card className="h-full border-border/80 transition-colors hover:border-primary/30">
                <CardHeader className="gap-2">
                  <time
                    dateTime={post.date}
                    className="text-xs text-muted-foreground"
                  >
                    {formatDate(post.date)}
                  </time>
                  <CardTitle className="font-heading text-base leading-snug">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-primary"
                    >
                      {post.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="line-clamp-3 text-pretty">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="pt-0">
                  <Button variant="link" className="h-auto p-0" asChild>
                    <Link href={`/blog/${post.slug}`}>Read</Link>
                  </Button>
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
