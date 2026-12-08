import { site } from "@/content/site";

/** schema.org data for search engines. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
    />
  );
}

/** The work every page retells. */
export const ramayana = {
  "@type": "Book",
  name: "Ramayana",
  author: { "@type": "Person", name: "Valmiki" },
  inLanguage: "sa",
} as const;

export const absolute = (path: string) => `${site.url}${path}`;
