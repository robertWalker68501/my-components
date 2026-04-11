export type ComponentDocumentation = {
  overview: string[];
  whenToUse?: string[];
  usageExample: string;
  propsOrApi?: string[];
};

export const componentDocumentation: Record<string, ComponentDocumentation> = {
  "form-field-control": {
    overview: [
      "FormFieldControl wraps react-hook-form’s Controller with the shadcn Field primitives (label, description, error). It keeps one consistent pattern for text inputs, email/password fields, textareas, and selects.",
      "Validation messages from your Zod schema flow into FieldError automatically when you use zodResolver on the form.",
    ],
    whenToUse: [
      "You want typed field names from FieldPath<T> and a single component API instead of repeating Controller + Field markup.",
      "Forms that mix inputs, textareas, and selects with the same spacing and error styling.",
    ],
    usageExample: `import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { FormFieldControl } from "@/components/forms/FormFieldControl";
import { Button } from "@/components/ui/button";

const schema = z.object({
  email: z.string().email(),
  bio: z.string().min(10, "Tell us a bit more."),
  role: z.string().min(1, "Pick a role."),
});

type FormValues = z.infer<typeof schema>;

export function ProfileForm() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", bio: "", role: "" },
  });

  return (
    <form
      onSubmit={form.handleSubmit((data) => console.log(data))}
      className="space-y-4 max-w-md"
    >
      <FormFieldControl
        control={form.control}
        name="email"
        type="email"
        label="Email"
        placeholder="you@example.com"
        autoComplete="email"
      />
      <FormFieldControl
        control={form.control}
        name="bio"
        type="textarea"
        label="Bio"
        rows={4}
        description="Shown on your public profile."
      />
      <FormFieldControl
        control={form.control}
        name="role"
        type="select"
        label="Role"
        options={[
          { label: "Designer", value: "designer" },
          { label: "Engineer", value: "engineer" },
        ]}
      />
      <Button type="submit">Save</Button>
    </form>
  );
}`,
    propsOrApi: [
      "Discriminated by type: \"text\" | \"email\" | \"password\" (optional inputMode, autoComplete), \"textarea\" (optional rows), or \"select\" (required options: { label, value }[]).",
      "Shared: control, name, label, optional placeholder, description, disabled, className, required.",
    ],
  },

  "deferred-file-upload-form": {
    overview: [
      "DeferredFileUploadForm wraps DeferredFileUploadField (hidden input + preview) with useUploadThing so files stay local until submit. Images get a thumbnail; other files show name and size.",
      "The UploadThing route used here is deferredFormUpload. Configure UPLOADTHING_SECRET and UPLOADTHING_APP_ID (or your host’s equivalents) so real uploads succeed.",
      "A full-page playground lives at /demo/deferred-file-upload.",
    ],
    whenToUse: [
      "Profile avatars, attachments, or any flow where you want validation and metadata before hitting storage.",
      "When you should not auto-upload on selection—only after the user confirms the rest of the form.",
    ],
    usageExample: `import { DeferredFileUploadForm } from "@/components/forms/deferred-file-upload-form";

export function AvatarStep() {
  return (
    <DeferredFileUploadForm
      imageOnly
      onUploaded={({ url, name, key }) => {
        // Save url with your API; key is the UploadThing object key
        console.log({ url, name, key });
      }}
    />
  );
}`,
    propsOrApi: [
      "imageOnly: optional; tightens Zod to image MIME types and sets accept=\"image/*\".",
      "accept: optional native accept string when imageOnly is false.",
      "onUploaded: optional callback with url, name, key, serverData after a successful upload.",
      "className: passed to the outer Card.",
      "Pair with DeferredFileUploadField inside your own forms if you only need the picker + preview without this Card wrapper.",
    ],
  },

  "site-header": {
    overview: [
      "SiteHeader is the sticky top bar: logo, in-page anchors, theme switcher, and auth calls-to-action. It is designed to sit once at the top of the marketing layout.",
    ],
    whenToUse: [
      "Public marketing shell or docs sites where you need consistent navigation and sign-in entry points.",
    ],
    usageExample: `import { SiteHeader } from "@/components/layout/site-header";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
    </>
  );
}`,
  },

  "site-footer": {
    overview: [
      "SiteFooter groups a short product blurb with link columns (Library, Project). Update footerLinks inside the component when routes change.",
    ],
    whenToUse: ["Bottom-of-page chrome paired with SiteHeader on the same layout."],
    usageExample: `import { SiteFooter } from "@/components/layout/site-footer";

// Typically placed after <main> in the same layout as SiteHeader.
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}`,
  },

  "mode-toggle": {
    overview: [
      "ModeToggle is a compact dropdown bound to next-themes: Light, Dark, and System. It avoids hydration flashes by deferring the real icon until the client has mounted.",
    ],
    whenToUse: [
      "Anywhere you need manual theme override (navbar, settings drawer, footer).",
    ],
    usageExample: `import { ModeToggle } from "@/components/mode-toggle";

export function Toolbar() {
  return (
    <div className="flex items-center gap-2">
      <ModeToggle />
    </div>
  );
}`,
    propsOrApi: [
      "Requires ThemeProvider (attribute=\"class\") above it in the tree—already provided by the root layout in this project.",
    ],
  },

  "theme-provider": {
    overview: [
      "ThemeProvider is a thin client re-export of next-themes’ ThemeProvider. The root layout wraps the app so .dark class toggling and system preference work everywhere.",
    ],
    whenToUse: [
      "Once at the root of the app (already configured). Add another instance only if you intentionally scope theme for an embedded subtree (rare).",
    ],
    usageExample: `import { ThemeProvider } from "@/components/providers/theme-provider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}`,
  },

  "hero-section": {
    overview: [
      "HeroSection is a two-column hero: eyebrow, headline, supporting copy, primary and secondary buttons, and the hero image on large screens.",
    ],
    whenToUse: ["Home or landing pages where you need a strong first screen without a generic full-bleed gradient template."],
    usageExample: `import { HeroSection } from "@/components/landing/hero-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      {/* other sections */}
    </>
  );
}`,
  },

  "features-section": {
    overview: [
      "FeaturesSection renders a heading and a responsive grid of feature cards with icons, tuned for the kit’s story (auth, forms, UserMenu, theming).",
    ],
    whenToUse: ["Below the hero when you want scannable capability bullets."],
    usageExample: `import { FeaturesSection } from "@/components/landing/features-section";

export default function Page() {
  return <FeaturesSection />;
}`,
  },

  "blog-preview-section": {
    overview: [
      "BlogPreviewSection pulls the latest posts via getLatestBlogPosts from lib/content/blog-posts and renders cards with dates, titles, excerpts, and read links.",
    ],
    whenToUse: [
      "Marketing home pages before you wire a CMS—swap the data helper later without changing the section markup.",
    ],
    usageExample: `import { BlogPreviewSection } from "@/components/landing/blog-preview-section";

export default function Page() {
  return <BlogPreviewSection />;
}`,
  },

  "cta-section": {
    overview: [
      "CtaSection is a bordered band with teal-tinted background, headline, supporting text, and two actions (primary + outline).",
    ],
    whenToUse: ["Mid-page conversion block before contact or footer."],
    usageExample: `import { CtaSection } from "@/components/landing/cta-section";

export default function Page() {
  return <CtaSection />;
}`,
  },

  "contact-section": {
    overview: [
      "ContactSection is a two-column block: copy on the left and a simple card with email plus a placeholder for repo or social links.",
    ],
    whenToUse: ["End of landing flow before the footer."],
    usageExample: `import { ContactSection } from "@/components/landing/contact-section";

export default function Page() {
  return <ContactSection />;
}`,
  },
};
