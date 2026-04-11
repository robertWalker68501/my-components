import Link from "next/link";

import { requireAdmin } from "@/lib/admin/require-admin";
import { BlogPostForm } from "@/components/admin/blog-post-form";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "New post · Admin",
};

export default async function AdminNewBlogPostPage() {
  await requireAdmin();

  return (
    <div className="space-y-8">
      <div>
        <Button variant="ghost" size="sm" className="-ml-2 mb-2" asChild>
          <Link href="/admin/blog">← All posts</Link>
        </Button>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          New blog post
        </h1>
      </div>
      <BlogPostForm />
    </div>
  );
}
