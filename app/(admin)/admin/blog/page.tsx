import Link from "next/link";

import { requireAdmin } from "@/lib/admin/require-admin";
import { DeleteRowButton } from "@/components/admin/delete-row-button";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import prisma from "@/lib/prisma";

export const metadata = {
  title: "Blog · Admin",
};

export default async function AdminBlogPage() {
  await requireAdmin();

  const posts = await prisma.blogPost.findMany({
    orderBy: { date: "desc" },
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
            Blog
          </h1>
          <p className="mt-2 text-muted-foreground">
            Published posts appear on{" "}
            <Link href="/blog" className="text-primary underline-offset-4 hover:underline">
              /blog
            </Link>{" "}
            and the home page preview. Drafts are admin-only.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/blog/new">New post</Link>
        </Button>
      </div>

      {posts.length === 0 ? (
        <p className="text-muted-foreground">
          No posts yet. Add one, or run{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
            npx prisma db seed
          </code>{" "}
          to import the starter articles.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border/80">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-end">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="font-medium">{post.title}</TableCell>
                  <TableCell>
                    <code className="text-xs">{post.slug}</code>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {post.date}
                  </TableCell>
                  <TableCell>
                    {post.published ? (
                      <Badge variant="secondary">Published</Badge>
                    ) : (
                      <Badge variant="outline">Draft</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-end">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/admin/blog/${post.id}`}>Edit</Link>
                      </Button>
                      <DeleteRowButton
                        label="Delete"
                        itemLabel={post.title}
                        itemId={post.id}
                        resource="blog"
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
