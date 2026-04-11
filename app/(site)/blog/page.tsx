import Link from "next/link";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAllPublishedBlogPosts } from "@/lib/content/blog-queries";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

export default async function BlogIndexPage() {
  const sorted = await getAllPublishedBlogPosts();

  return (
    <div className="flex flex-1 flex-col">
      <div className="border-b border-border/60 bg-muted/20 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Writing
          </h1>
          <p className="mt-3 text-muted-foreground">
            Notes on the component kit and how we use it in real projects.
          </p>
        </div>
      </div>
      <div className="mx-auto w-full max-w-3xl flex-1 space-y-4 px-4 py-12 sm:px-6">
        {sorted.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <Card className="border-border/80 transition-colors hover:border-primary/30">
              <CardHeader>
                <time
                  dateTime={post.date}
                  className="text-xs text-muted-foreground"
                >
                  {formatDate(post.date)}
                </time>
                <CardTitle className="font-heading text-lg">
                  {post.title}
                </CardTitle>
                <CardDescription>{post.excerpt}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
