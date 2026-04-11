import Link from "next/link";

import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="border-y border-border/40 bg-muted/25 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-primary/5 px-8 py-14 dark:bg-primary/10 sm:px-12 lg:px-16">
          <div
            className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-primary/15 blur-2xl"
            aria-hidden
          />
          <div className="relative max-w-2xl">
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Ship the boring parts once.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Use this repo as the reference implementation, then lift
              components into client work without re-solving auth and forms
              every time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="h-10 px-5" asChild>
                <Link href="/sign-up">Create an account</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-10 px-5" asChild>
                <Link href="/#features">Explore components</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
