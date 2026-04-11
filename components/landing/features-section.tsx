import { KeyRound, LayoutTemplate, Palette, UserRound } from "lucide-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: KeyRound,
    title: "Auth surfaces",
    description:
      "Sign-in and sign-up forms wired to Better Auth, plus AuthButtons that know when to show account actions.",
  },
  {
    icon: LayoutTemplate,
    title: "FormFieldControl",
    description:
      "One wrapper from Zod schema to shadcn fields—labels, descriptions, and errors without repeating boilerplate.",
  },
  {
    icon: UserRound,
    title: "UserMenu",
    description:
      "Avatar, session metadata, and sign-out in a drop-in menu that matches your teal system out of the box.",
  },
  {
    icon: Palette,
    title: "Light & dark",
    description:
      "Tokens tuned for both modes so components you export still look intentional beside the rest of your UI.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-b border-border/40 bg-muted/20 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Built for speed, not for screenshots.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Four areas we refine first—everything else hangs off these
            primitives.
          </p>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {features.map((item, i) => (
            <li key={item.title}>
              <Card
                className={
                  i === 0
                    ? "border-primary/25 bg-card ring-primary/10 lg:row-span-1"
                    : "border-border/80"
                }
              >
                <CardHeader className="gap-3">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <item.icon className="size-4" aria-hidden />
                  </div>
                  <CardTitle className="font-heading text-base">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-pretty leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
