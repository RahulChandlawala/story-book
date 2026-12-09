import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Characters } from "@/components/story/Characters";
import { JourneyMap } from "@/components/story/JourneyMap";
import { KandasSection } from "@/components/home/KandasSection";
import { AnimationDirector } from "@/lib/animation/AnimationDirector";
import { SceneMoods } from "@/lib/audio/sound";
import { JsonLd, absolute, ramayana } from "@/components/seo/JsonLd";
import { alternates } from "@/i18n/metadata";
import { library } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { lang } = await library();
  return { alternates: alternates(lang, "/") };
}

export default async function HomePage() {
  const { lang, ui: t, href } = await library();
  return (
    <>
      <JsonLd
        data={{
          "@type": "WebSite",
          name: t.site.title,
          url: absolute(href("/")),
          description: t.site.description,
          inLanguage: lang,
          about: ramayana,
        }}
      />
      <Hero />
      <Characters />
      <JourneyMap />
      <KandasSection />
      {/* Last, so it hydrates with the content it animates. */}
      <AnimationDirector />
      <SceneMoods />
    </>
  );
}
