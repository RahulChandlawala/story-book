import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { getLibrary, type Library } from "@/content/library";
import { hasLocale, type Locale } from "./locales";

/** The language of the page being rendered, from the [lang] root segment. */
export async function currentLang(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

/** The story and interface text in the current page's language. */
export async function library(): Promise<Library> {
  return getLibrary(await currentLang());
}
