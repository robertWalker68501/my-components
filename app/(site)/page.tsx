import { BlogPreviewSection } from "@/components/landing/blog-preview-section";
import { ContactSection } from "@/components/landing/contact-section";
import { CtaSection } from "@/components/landing/cta-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HeroSection } from "@/components/landing/hero-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <BlogPreviewSection />
      <CtaSection />
      <ContactSection />
    </>
  );
}
