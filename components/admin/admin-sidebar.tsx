"use client";

import Link from "next/link";

import { ModeToggle } from "@/components/mode-toggle";
import { SidebarFooter } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/components", label: "Kit components" },
  { href: "/admin/blog", label: "Blog" },
];

type Props = {
  email?: string | null;
};

export function AdminSidebar({ email }: Props) {
  return (
    <aside className="flex min-h-full w-56 shrink-0 flex-col border-r border-border bg-card">
      <div className="flex min-h-0 flex-1 flex-col px-3 py-6">
        <p className="px-2 font-heading text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Admin
        </p>
        <nav className="mt-4 flex flex-col gap-0.5" aria-label="Admin">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors",
                "hover:bg-muted hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <SidebarFooter className="border-t border-border/60 bg-card px-1 pb-4 pt-3">
        <div className="flex items-center justify-between gap-2 px-2">
          <span className="text-xs text-muted-foreground">Theme</span>
          <ModeToggle />
        </div>
        <div className="mt-3 space-y-2 px-2 text-xs text-muted-foreground">
          <p className="truncate" title={email ?? undefined}>
            {email ?? "Signed in"}
          </p>
          <Link
            href="/"
            className="inline-block text-sm font-medium text-primary hover:underline"
          >
            ← Back to site
          </Link>
        </div>
      </SidebarFooter>
    </aside>
  );
}
