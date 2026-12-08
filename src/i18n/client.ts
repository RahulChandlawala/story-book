"use client";

import { usePathname } from "next/navigation";
import { splitLocale, type Locale } from "./locales";
import { ui, type UI } from "./ui";

/** The page's language and its language-free path, e.g. { lang: "hi", path: "/kandas/bala" }. */
export function usePage(): { lang: Locale; path: string } {
  return splitLocale(usePathname());
}

/** Interface text in the page's language. */
export function useUi(): UI {
  return ui[usePage().lang];
}
