export type PreviewDisplay = "inline" | "iframe";

export type CatalogItem = {
  name: string;
  /** URL segment for /components/[slug] and /preview/[slug] when iframe */
  slug: string;
  importPath: string;
  description: string;
  preview: PreviewDisplay;
  /** Suggested iframe height (px) for iframe previews */
  iframeHeight?: number;
};

export type CatalogCategory = {
  id: string;
  title: string;
  description: string;
  items: CatalogItem[];
};

/**
 * Default kit catalog (used when the database has no rows, on DB errors, and for `prisma/seed`).
 */
export const STATIC_KIT_CATEGORIES: CatalogCategory[] = [
  {
    id: "forms",
    title: "Forms",
    description:
      "Built on Zod, react-hook-form, and shadcn field primitives.",
    items: [
      {
        name: "FormFieldControl",
        slug: "form-field-control",
        importPath: "@/components/forms/FormFieldControl",
        description:
          "Connects control, label, description, and errors for input, textarea, and select fields.",
        preview: "inline",
      },
      {
        name: "DeferredFileUploadForm",
        slug: "deferred-file-upload-form",
        importPath: "@/components/forms/deferred-file-upload-form",
        description:
          "File picker with local preview; UploadThing uploads only when the form is submitted (Zod + react-hook-form).",
        preview: "inline",
      },
    ],
  },
  {
    id: "layout",
    title: "Layout & chrome",
    description: "Global shell and theme controls.",
    items: [
      {
        name: "SiteHeader",
        slug: "site-header",
        importPath: "@/components/layout/site-header",
        description: "Top navigation with logo, section links, and auth CTAs.",
        preview: "iframe",
        iframeHeight: 200,
      },
      {
        name: "SiteFooter",
        slug: "site-footer",
        importPath: "@/components/layout/site-footer",
        description: "Footer with blurb and grouped links.",
        preview: "iframe",
        iframeHeight: 420,
      },
      {
        name: "ModeToggle",
        slug: "mode-toggle",
        importPath: "@/components/mode-toggle",
        description: "Light / dark / system theme switcher using next-themes.",
        preview: "inline",
      },
      {
        name: "ThemeProvider",
        slug: "theme-provider",
        importPath: "@/components/providers/theme-provider",
        description: "Client wrapper for next-themes ThemeProvider.",
        preview: "iframe",
        iframeHeight: 220,
      },
    ],
  },
  {
    id: "marketing",
    title: "Marketing sections",
    description: "Composable sections used on the home page.",
    items: [
      {
        name: "HeroSection",
        slug: "hero-section",
        importPath: "@/components/landing/hero-section",
        description: "Hero with headline, copy, and hero image.",
        preview: "iframe",
        iframeHeight: 560,
      },
      {
        name: "FeaturesSection",
        slug: "features-section",
        importPath: "@/components/landing/features-section",
        description: "Feature cards highlighting kit capabilities.",
        preview: "iframe",
        iframeHeight: 720,
      },
      {
        name: "BlogPreviewSection",
        slug: "blog-preview-section",
        importPath: "@/components/landing/blog-preview-section",
        description:
          "Latest posts grid (database with static fallback via blog-queries).",
        preview: "iframe",
        iframeHeight: 640,
      },
      {
        name: "CtaSection",
        slug: "cta-section",
        importPath: "@/components/landing/cta-section",
        description: "Call-to-action band with primary actions.",
        preview: "iframe",
        iframeHeight: 320,
      },
      {
        name: "ContactSection",
        slug: "contact-section",
        importPath: "@/components/landing/contact-section",
        description: "Contact stub with email and notes.",
        preview: "iframe",
        iframeHeight: 380,
      },
    ],
  },
];

/** @deprecated Use `getKitCategories()` from `@/lib/content/catalog-queries` in async contexts. */
export const kitCategories = STATIC_KIT_CATEGORIES;

export const uiPrimitiveModules: string[] = [
  "accordion",
  "alert-dialog",
  "alert",
  "aspect-ratio",
  "avatar",
  "badge",
  "breadcrumb",
  "button-group",
  "button",
  "calendar",
  "card",
  "carousel",
  "chart",
  "checkbox",
  "collapsible",
  "combobox",
  "command",
  "context-menu",
  "dialog",
  "direction",
  "drawer",
  "dropdown-menu",
  "empty",
  "field",
  "hover-card",
  "input-group",
  "input-otp",
  "input",
  "item",
  "kbd",
  "label",
  "menubar",
  "native-select",
  "navigation-menu",
  "pagination",
  "popover",
  "progress",
  "radio-group",
  "resizable",
  "scroll-area",
  "select",
  "separator",
  "sheet",
  "sidebar",
  "skeleton",
  "slider",
  "sonner",
  "spinner",
  "switch",
  "table",
  "tabs",
  "textarea",
  "toggle-group",
  "toggle",
  "tooltip",
].sort((a, b) => a.localeCompare(b));

/** Sync helper for seed scripts only. */
export function getStaticKitItems(): CatalogItem[] {
  return STATIC_KIT_CATEGORIES.flatMap((c) => c.items);
}
