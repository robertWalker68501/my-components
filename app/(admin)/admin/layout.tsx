import type { ReactNode } from "react";

import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { requireAdmin } from "@/lib/admin/require-admin";

export default async function AdminLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const session = await requireAdmin();

  return (
    <div className="flex min-h-full flex-1">
      <AdminSidebar email={session.user.email ?? null} />
      <div className="min-w-0 flex-1 px-4 py-8 md:px-10">{children}</div>
    </div>
  );
}
