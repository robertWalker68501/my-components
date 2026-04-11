import { notFound } from "next/navigation";

import { ThemeProviderIframeDemo } from "@/components/component-docs/theme-provider-iframe-demo";
import { BlogPreviewSection } from "@/components/landing/blog-preview-section";
import { ContactSection } from "@/components/landing/contact-section";
import { CtaSection } from "@/components/landing/cta-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HeroSection } from "@/components/landing/hero-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getIframePreviewSlugs } from "@/lib/content/catalog-queries";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getIframePreviewSlugs();
  return slugs.map((slug: string) => ({ slug }));
}

export default async function ComponentPreviewPage({ params }: Props) {
  const { slug } = await params;
  const allowed = new Set(await getIframePreviewSlugs());
  if (!allowed.has(slug)) notFound();

  return (
    <div className="min-h-0 w-full bg-background text-foreground">
      {slug === "site-header" ? (
        <>
          <SiteHeader />
          <div className="border-t border-dashed border-border/60 bg-muted/20 px-4 py-8 text-center text-sm text-muted-foreground">
            Page content sits below the header in a real layout.
          </div>
        </>
      ) : null}
      {slug === "site-footer" ? (
        <div className="flex min-h-[360px] flex-col justify-end">
          <SiteFooter />
        </div>
      ) : null}
      {slug === "theme-provider" ? <ThemeProviderIframeDemo /> : null}
      {slug === "hero-section" ? <HeroSection /> : null}
      {slug === "features-section" ? <FeaturesSection /> : null}
      {slug === "blog-preview-section" ? <BlogPreviewSection /> : null}
      {slug === "cta-section" ? <CtaSection /> : null}
      {slug === "contact-section" ? <ContactSection /> : null}
    </div>
  );
}
