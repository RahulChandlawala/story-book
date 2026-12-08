import type { MetadataRoute } from "next";
import { chapters } from "@/content/chapters";
import { characterSlug, characters } from "@/content/characters";
import { kandas } from "@/content/kandas";
import { site } from "@/content/site";

/** Every page of the site: home, the seven kandas, their chapters, and the characters. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, image?: string): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority,
    ...(image ? { images: [`${site.url}${image}`] } : {}),
  });
  return [
    page("/", 1, "/paintings/rama-varuna.jpg"),
    ...kandas.map((k) => page(`/kandas/${k.slug}`, 0.9, k.painting.src)),
    ...chapters.map((c) => page(`/kandas/${c.kanda}/${c.slug}`, 0.8, c.cover.painting.src)),
    ...characters.map((c) => page(`/characters/${characterSlug(c.name)}`, 0.6, c.painting.src)),
  ];
}
