import Link from "next/link";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-b border-border/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Contact
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              This section is a stub you can wire to a form provider or your
              inbox. For now, reach out directly.
            </p>
          </div>
          <div className="flex flex-col gap-6 rounded-xl border border-border/80 bg-card p-6 ring-1 ring-foreground/5">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Email
              </p>
              <Link
                href="mailto:hello@example.com"
                className="mt-1 inline-block text-foreground underline-offset-4 hover:text-primary hover:underline"
              >
                hello@example.com
              </Link>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Repository
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Local component kit — add your repo link in this block when you
                publish.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
