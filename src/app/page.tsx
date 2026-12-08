import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Characters } from "@/components/story/Characters";
import { JourneyMap } from "@/components/story/JourneyMap";
import { KandasSection } from "@/components/home/KandasSection";
import { AnimationDirector } from "@/lib/animation/AnimationDirector";
import { JsonLd, ramayana } from "@/components/seo/JsonLd";
import { site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <JsonLd data={{ "@type": "WebSite", name: site.title, url: site.url, description: site.description, about: ramayana }} />
      <Hero />
      <Characters />
      <JourneyMap />
      <KandasSection />
      {/* Last, so it hydrates with the content it animates. */}
      <AnimationDirector />
    </>
  );
}
