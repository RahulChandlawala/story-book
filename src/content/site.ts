/**
 * The site's public address, for canonical links, the sitemap and social
 * cards. Set NEXT_PUBLIC_SITE_URL in production; on Vercel the production
 * domain is picked up automatically.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  name: "Ramayana",
  url: siteUrl.replace(/\/$/, ""),
  title: "Ramayana: An Illustrated Journey Through the Seven Kandas",
  description:
    "An immersive, illustrated journey through Valmiki’s Ramayana, from the birth of the first verse to the return of Rama, told across its seven kandas.",
  nav: [
    { label: "Characters", href: "/#epic" },
    { label: "The Journey", href: "/#journey" },
    { label: "Seven Kandas", href: "/#kandas" },
    { label: "Sources", href: "/#sources" },
  ],
} as const;
