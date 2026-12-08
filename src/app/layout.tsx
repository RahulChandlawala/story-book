import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Montserrat, Tiro_Devanagari_Sanskrit } from "next/font/google";
import { PageCurtain } from "@/components/layout/PageCurtain";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Atmosphere } from "@/components/three/Atmosphere";
import { SmoothScroll } from "@/lib/smooth-scroll";
import { site } from "@/content/site";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: ["Ramayana", "Valmiki", "Rama", "Sita", "Hanuman", "Raja Ravi Varma", "Mewar Ramayana"],
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    locale: "en",
    siteName: site.name,
    images: [{ url: "/paintings/rama-varuna.jpg", width: 1280, height: 1766, alt: "Rama Conquers Varuna, the Sea God, by Raja Ravi Varma" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0a0908",
  colorScheme: "dark",
};

/** Marks the document as scripted before paint, so reveal-animated content
 *  starts hidden only when JavaScript will actually animate it in. */
const jsFlag = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${montserrat.variable} ${tiro.variable}`}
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
          Skip to content
        </a>
        <SmoothScroll />
        <SiteHeader />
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
