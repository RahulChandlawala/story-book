import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd, absolute, ramayana } from "@/components/seo/JsonLd";
import { FamilyMap, type MapNode } from "@/components/story/FamilyMap";
import { mapPositions, ties } from "@/content/relations";
import { alternates, openGraphBase, shareImage } from "@/i18n/metadata";
import { library } from "@/i18n/server";
import { cropStyle } from "@/lib/crop";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, ui: t, paintings } = await library();
  const links = alternates(lang, "/characters");
  return {
    title: t.family.title,
    description: t.family.intro,
    alternates: links,
    openGraph: {
      ...openGraphBase(lang),
      url: links.canonical,
      title: t.family.title,
      description: t.family.intro,
      images: shareImage(lang, "family", paintings.panchayatan.alt),
    },
  };
}

/** Everyone in one picture: the families, the friendships and the feuds. */
export default function FamilyPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-night" />}>
      <FamilyContent />
    </Suspense>
  );
}

async function FamilyContent() {
  const { lang, ui: t, href, characters, paintings } = await library();
  const nodes: MapNode[] = characters.flatMap((c) => {
    const at = mapPositions[c.id];
    if (!at) return [];
    return [
      {
        id: c.id,
        name: c.name,
        href: href(`/characters/${c.slug}`),
        side: c.side,
        src: c.painting.src,
        // A small circle: square, and a little closer than the arch portraits.
        crop: cropStyle({ ...c, zoom: c.zoom * 1.35 }, 1),
        x: at.x,
        y: at.y,
      },
    ];
  });

  return (
    <article
      data-share-painting={paintings.panchayatan.src}
      className="min-h-dvh bg-night pt-[calc(var(--header-h)+4rem)] pb-28 text-bone-soft"
    >
      <JsonLd
        data={{
          "@type": "CollectionPage",
          name: t.family.title,
          description: t.family.intro,
          inLanguage: lang,
          url: absolute(href("/characters")),
          isPartOf: ramayana,
          hasPart: characters.map((c) => ({ "@type": "Person", name: c.name, url: absolute(href(`/characters/${c.slug}`)) })),
        }}
      />
      <header className="mx-auto max-w-3xl px-6 text-center">
        <p className="label text-gold">{t.family.kicker}</p>
        <h1 className="mt-5 font-display text-[clamp(3rem,9vw,7rem)] leading-[0.9]">{t.family.title}</h1>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed opacity-75">{t.family.intro}</p>
      </header>
      <div className="mx-auto mt-14 max-w-6xl px-4 sm:px-6">
        <FamilyMap nodes={nodes} ties={ties} />
      </div>
    </article>
  );
}
