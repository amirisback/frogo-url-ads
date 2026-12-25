import "server-only";
import { i18n, type Locale } from "@/i18n/config";
import { getDictionary, hasLocale, type Dictionary } from "@/lib/dictionaries";

export const COOKIE_NAME = "NEXT_LOCALE";

/**
 * Static-export safe locale resolver.
 * GitHub Pages serves pre-rendered static HTML without server request cookies,
 * so the build-time locale falls back to NEXT_PUBLIC_DEFAULT_LOCALE or i18n.defaultLocale.
 */
export async function getCurrentLocale(): Promise<Locale> {
  const configured = process.env.NEXT_PUBLIC_DEFAULT_LOCALE?.trim();
  if (configured && hasLocale(configured)) {
    return configured;
  }

  return i18n.defaultLocale;
}

export async function getCurrentDictionary(): Promise<{
  locale: Locale;
  dict: Dictionary;
}> {
  const locale = await getCurrentLocale();
  const dict = await getDictionary(locale);
  return { locale, dict };
}
