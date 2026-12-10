import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Montserrat, Mukta, Tiro_Devanagari_Hindi, Tiro_Devanagari_Sanskrit } from "next/font/google";
import { PageCurtain } from "@/components/layout/PageCurtain";
import { SiteHeader, type MenuKanda, type NavItem } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Atmosphere } from "@/components/three/Atmosphere";
import { SmoothScroll } from "@/lib/smooth-scroll";
import { OfflineSupport } from "@/lib/offline";
import { site } from "@/content/site";
import { locales } from "@/i18n/locales";
import { openGraphBase, shareImage } from "@/i18n/metadata";
import { library } from "@/i18n/server";
import "../globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const tiro = Tiro_Devanagari_Sanskrit({
  variable: "--font-tiro",
  subsets: ["devanagari", "latin"],
  weight: "400",
  display: "swap",
});

// Hindi faces: fetched only when Devanagari text needs them, never preloaded.
const tiroHindi = Tiro_Devanagari_Hindi({
  variable: "--font-tiro-hindi",
  subsets: ["devanagari"],
  weight: "400",
  display: "swap",
  preload: false,
});

const mukta = Mukta({
  variable: "--font-mukta",
  subsets: ["devanagari"],
  weight: ["300", "400", "500"],
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { lang, ui } = await library();
  return {
    metadataBase: new URL(site.url),
    title: { default: ui.site.title, template: `%s · ${ui.site.name}` },
    description: ui.site.description,
    applicationName: ui.site.name,
    keywords: ui.site.keywords,
    openGraph: {
      title: ui.site.title,
      description: ui.site.description,
      type: "website",
      ...openGraphBase(lang),
      images: shareImage(lang, "home", ui.site.ogAlt),
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: "#0a0908",
  colorScheme: "dark",
};

/** Marks the document as scripted before paint, so reveal-animated content
 *  starts hidden only when JavaScript will actually animate it in. */
const jsFlag = `document.documentElement.classList.add('js')`;

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { lang, ui, kandas, href } = await library();
  const nav: NavItem[] = (["epic", "journey", "kandas", "sources"] as const).map((id) => ({
    id,
    label: ui.nav[id],
    // Characters has its own page, the family map; the rest are home sections.
    href: href(id === "epic" ? "/characters" : `/#${id}`),
  }));
  const menuKandas: MenuKanda[] = kandas.map((k) => ({ slug: k.slug, short: k.short, alt: k.alt }));

  return (
    <html
      lang={lang}
      className={`${bodoni.variable} ${montserrat.variable} ${tiro.variable} ${tiroHindi.variable} ${mukta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body className="flex min-h-dvh flex-col overflow-x-clip">
        <a
          href="#main"
          className="label sr-only z-[70] bg-bone px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {ui.skip}
        </a>
        <SmoothScroll />
        <OfflineSupport message={ui.offline} />
        <SiteHeader nav={nav} kandas={menuKandas} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Atmosphere />
        <PageCurtain />
      </body>
    </html>
  );
}
