// SEO configuration and helpers
// Centralized SEO settings compatible with Next.js static export & GitHub Pages

import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { i18n } from "@/i18n/config";
import { SITE_URL, withBasePath } from "@/lib/site";

const SITE_NAME = process.env.NEXT_PUBLIC_APP_NAME?.trim() || "Frogo URL Ads";

export const seoConfig = {
  siteUrl: SITE_URL,
  siteName: SITE_NAME,
  defaultLocale: i18n.defaultLocale,
  locales: i18n.locales,
} as const;

export interface AlternatesResult {
  canonical: string;
}

/**
 * Generate canonical URL
 */
export function generateAlternates(pathname: string): AlternatesResult {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return {
    canonical: `${seoConfig.siteUrl}${cleanPath === "/" ? "" : cleanPath}`,
  };
}

/**
 * Generate Open Graph metadata for a page
 */
export function generateOgMetadata({
  title,
  description,
  locale,
  pathname = "",
  images,
}: {
  title: string;
  description: string;
  locale: Locale;
  pathname?: string;
  images?: string[];
}): Metadata["openGraph"] {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return {
    title,
    description,
    siteName: seoConfig.siteName,
    locale: locale === "id" ? "id_ID" : "en_US",
    alternateLocale: seoConfig.locales
      .filter((l) => l !== locale)
      .map((l) => (l === "id" ? "id_ID" : "en_US")),
    type: "website",
    url: `${seoConfig.siteUrl}${cleanPath === "/" ? "" : cleanPath}`,
    images: images ?? [
      {
        url: `${seoConfig.siteUrl}/icon-512x512.png`,
        width: 512,
        height: 512,
        alt: title,
      },
    ],
  };
}

/**
 * Generate Twitter Card metadata
 */
export function generateTwitterMetadata({
  title,
  description,
  images,
}: {
  title: string;
  description: string;
  images?: string[];
}): Metadata["twitter"] {
  return {
    card: "summary_large_image",
    title,
    description,
    images: images ?? [`${seoConfig.siteUrl}/icon-512x512.png`],
  };
}

/**
 * Generate JSON-LD structured data for a WebSite
 */
export function generateWebsiteJsonLd(locale: Locale): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
    inLanguage: locale === "id" ? "id-ID" : "en-US",
  };
}

/**
 * Generate JSON-LD structured data for an Organization
 */
export function generateOrganizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
    logo: `${seoConfig.siteUrl}/icon-512x512.svg`,
    sameAs: [
      "https://github.com/amirisback/frogo-url-ads",
      "https://github.com/amirisback/frogo-url-ads-android",
      "https://github.com/amirisback/frogo-url-ads-ios",
      "https://github.com/amirisback/frogo-url-ads-unity",
    ],
  };
}

/**
 * Generate JSON-LD structured data for the SDK suite
 */
export function generateSoftwareSuiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Frogo URL Ads",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Android, iOS, Unity",
    softwareVersion: "1.0.0",
    license: "https://www.apache.org/licenses/LICENSE-2.0",
    url: seoConfig.siteUrl,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}

/**
 * Generate full SEO metadata for a page
 * Combines title, description, Open Graph, Twitter, alternates
 */
export function generatePageSeo({
  title,
  description,
  locale,
  pathname = "",
  images,
  noIndex = false,
}: {
  title: string;
  description: string;
  locale: Locale;
  pathname?: string;
  images?: string[];
  noIndex?: boolean;
}): Metadata {
  const fullTitle =
    pathname === "" || pathname === "/"
      ? title
      : `${title} — ${seoConfig.siteName}`;

  return {
    metadataBase: new URL(seoConfig.siteUrl),
    title: fullTitle,
    description,
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          "max-image-preview": "large" as const,
          "max-snippet": -1,
          "max-video-preview": -1,
        },
    icons: {
      icon: [
        {
          url: withBasePath("/icon-192x192.png"),
          sizes: "192x192",
          type: "image/png",
        },
        {
          url: withBasePath("/icon-512x512.png"),
          sizes: "512x512",
          type: "image/png",
        },
        {
          url: withBasePath("/icon-192x192.svg"),
          sizes: "192x192",
          type: "image/svg+xml",
        },
        {
          url: withBasePath("/icon-512x512.svg"),
          sizes: "512x512",
          type: "image/svg+xml",
        },
      ],
      apple: [
        {
          url: withBasePath("/icon-192x192.png"),
          sizes: "192x192",
          type: "image/png",
        },
      ],
    },
    alternates: generateAlternates(pathname),
    openGraph: generateOgMetadata({
      title: fullTitle,
      description,
      locale,
      pathname,
      images,
    }),
    twitter: generateTwitterMetadata({ title: fullTitle, description, images }),
  };
}
