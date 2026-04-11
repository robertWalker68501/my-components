"use client";

import { useTheme } from "next-themes";

import { ModeToggle } from "@/components/mode-toggle";

export function ThemeProviderIframeDemo() {
  const { resolvedTheme } = useTheme();

  return (
    <div className="flex min-h-[180px] flex-col items-center justify-center gap-4 px-6 py-8">
      <p className="text-sm text-muted-foreground">
        Resolved theme:{" "}
        <span className="font-mono text-foreground">
          {resolvedTheme ?? "…"}
        </span>
      </p>
      <ModeToggle />
      <p className="max-w-sm text-center text-xs leading-relaxed text-muted-foreground">
        The root ThemeProvider supplies context; child components call{" "}
        <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.7rem]">
          useTheme()
        </code>{" "}
        or render <span className="font-medium">ModeToggle</span>.
      </p>
    </div>
  );
}
