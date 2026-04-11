import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/40">
      <div
        className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
        aria-hidden
      >
        <div className="absolute -left-1/4 top-0 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -right-1/4 bottom-0 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-28">
        <div className="flex flex-col gap-6">
          <p className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Component library
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Patterns you reach for on every new product.
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Sign-in flows, form controls, and auth chrome—typed, theme-aware,
            and composed from shadcn so they stay easy to copy into your next
            codebase.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" className="h-10 px-5" asChild>
              <Link href="/sign-up">Browse the kit</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-10 px-5" asChild>
              <Link href="/#features">See what&apos;s inside</Link>
            </Button>
          </div>
        </div>
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative aspect-[4/3] w-full max-w-md lg:max-w-none">
            <Image
              src="/assets/images/hero-image.png"
              alt=""
              width={640}
              height={480}
              priority
              className="object-contain drop-shadow-sm dark:drop-shadow-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
