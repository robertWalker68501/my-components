"use client";

import { ModeToggle } from "@/components/mode-toggle";

export function ModeTogglePreview() {
  return (
    <div className="flex min-h-[120px] flex-col items-center justify-center gap-3 rounded-xl border border-border/80 bg-muted/30 px-6 py-8">
      <p className="text-center text-sm text-muted-foreground">
        Theme menu (light / dark / system)
      </p>
      <ModeToggle />
    </div>
  );
}
