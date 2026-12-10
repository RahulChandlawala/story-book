import type { MetadataRoute } from "next";
import { chapters } from "@/content/chapters";
import { characterSlug, characters } from "@/content/characters";
import { kandas } from "@/content/kandas";
import { site } from "@/content/site";
import { localePath, locales } from "@/i18n/locales";

/**
 * Every page of the site in every language: home, the seven kandas, their
 * chapters, the family map, and the characters. Each entry links its other editions.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;
  const page = (path: string, priority: number, image: string): MetadataRoute.Sitemap =>
    locales.map((lang) => ({
      url: url(localePath(lang, path)),
      changeFrequency: "monthly",
      priority,
      images: [url(image)],
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, url(localePath(l, path))])) },
    }));
  return [
    ...page("/", 1, "/paintings/rama-varuna.jpg"),
    ...kandas.flatMap((k) => page(`/kandas/${k.slug}`, 0.9, k.painting.src)),
    ...chapters.flatMap((c) => page(`/kandas/${c.kanda}/${c.slug}`, 0.8, c.cover.painting.src)),
    ...page("/characters", 0.7, "/paintings/rama-panchayatan.jpg"),
    ...characters.flatMap((c) => page(`/characters/${characterSlug(c.name)}`, 0.6, c.painting.src)),
  ];
}
