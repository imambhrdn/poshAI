"use client";

import { HeroSection } from "@/components/landing/hero-section";
import { UploadDemo } from "@/components/landing/upload-demo";
import { ShowcaseSection } from "@/components/landing/showcase-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <UploadDemo />
      <ShowcaseSection />
      <FeaturesSection />
      <SiteFooter />
    </main>
  );
}