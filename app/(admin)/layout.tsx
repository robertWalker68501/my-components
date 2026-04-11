import type { ReactNode } from "react";

export default function AdminSegmentLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-muted/30">{children}</div>
  );
}
