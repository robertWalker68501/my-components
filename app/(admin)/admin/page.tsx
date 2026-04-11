import Link from "next/link";

import { requireAdmin } from "@/lib/admin/require-admin";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import prisma from "@/lib/prisma";

export const metadata = {
  title: "Admin",
};

export default async function AdminDashboardPage() {
  await requireAdmin();

  const [componentCount, blogCount, categoryCount] = await Promise.all([
    prisma.kitCatalogItem.count(),
    prisma.blogPost.count(),
    prisma.kitCatalogCategory.count(),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Dashboard
        </h1>
        <p className="mt-2 text-muted-foreground">
          Manage the public component catalog and blog. Access requires an{" "}
          <code className="rounded bg-muted px-1 font-mono text-xs">
            admin
          </code>{" "}
          role or an email listed in{" "}
          <code className="rounded bg-muted px-1 font-mono text-xs">
            ADMIN_EMAILS
          </code>
          .
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-3">
        <li>
          <Link href="/admin/components">
            <Card className="h-full border-border/80 transition-colors hover:border-primary/40">
              <CardHeader>
                <CardTitle className="font-heading text-lg">
                  {componentCount}
                </CardTitle>
                <CardDescription>Kit components</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </li>
        <li>
          <Link href="/admin/blog">
            <Card className="h-full border-border/80 transition-colors hover:border-primary/40">
              <CardHeader>
                <CardTitle className="font-heading text-lg">
                  {blogCount}
                </CardTitle>
                <CardDescription>Blog posts</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </li>
        <li>
          <Card className="h-full border-border/80">
            <CardHeader>
              <CardTitle className="font-heading text-lg">
                {categoryCount}
              </CardTitle>
              <CardDescription>Component categories</CardDescription>
            </CardHeader>
          </Card>
        </li>
      </ul>
    </div>
  );
}
