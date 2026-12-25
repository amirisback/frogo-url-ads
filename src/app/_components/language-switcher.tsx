"use client";

import type { Locale } from "@/i18n/config";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  onLocaleChange?: (locale: Locale) => void;
}

const STORAGE_KEY = "frogo-url-ads-locale";

/**
 * Prepared client-side language switcher for static export builds.
 * Kept hidden/gone from primary UI by default per GUIDELINE.md until requested.
 */
export function LanguageSwitcher({
  currentLocale,
  onLocaleChange,
}: LanguageSwitcherProps) {
  const handleLanguageChange = (newLocale: Locale) => {
    if (newLocale === currentLocale) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, newLocale);
    } catch {
      // Ignore storage access errors in restricted browser contexts
    }

    onLocaleChange?.(newLocale);
  };

  return (
    <div className="flex items-center gap-1 rounded-full border border-border bg-muted p-1 shadow-xs">
      <button
        type="button"
        onClick={() => handleLanguageChange("id")}
        className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
          currentLocale === "id"
            ? "bg-card text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground"
        }`}
        aria-pressed={currentLocale === "id"}
        aria-label="Bahasa Indonesia"
      >
        <span>ID</span>
      </button>
      <button
        type="button"
        onClick={() => handleLanguageChange("en")}
        className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
          currentLocale === "en"
            ? "bg-card text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground"
        }`}
        aria-pressed={currentLocale === "en"}
        aria-label="English (US)"
      >
        <span>EN</span>
      </button>
    </div>
  );
}
