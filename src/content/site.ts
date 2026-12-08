/**
 * The site's public address, for canonical links, the sitemap and social
 * cards. Set NEXT_PUBLIC_SITE_URL in production; on Vercel the production
 * domain is picked up automatically. Names and descriptions, which differ by
 * language, live in src/i18n/ui.ts.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  url: siteUrl.replace(/\/$/, ""),
} as const;
