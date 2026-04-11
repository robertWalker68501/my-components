import Link from "next/link";

const footerLinks = {
  Library: [
    { href: "/components", label: "Components" },
    { href: "/#features", label: "Features" },
    { href: "/#writing", label: "Writing" },
    { href: "/sign-in", label: "Sign in" },
  ],
  Project: [
    { href: "/sign-up", label: "Get started" },
    { href: "/#contact", label: "Contact" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-heading text-sm font-medium text-foreground">
              My Components
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A personal kit of auth, forms, and layout primitives—built with
              Next.js, shadcn, and types you can lift into other apps.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="font-heading text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {title}
              </p>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 text-xs text-muted-foreground">
          © {new Date().getFullYear()} My Components. Built for reuse.
        </p>
      </div>
    </footer>
  );
}
