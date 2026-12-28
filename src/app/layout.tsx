import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { getCurrentLocale, getCurrentDictionary } from "@/lib/i18n-server";
import {
  generatePageSeo,
  generateOrganizationJsonLd,
  generateWebsiteJsonLd,
  generateSoftwareSuiteJsonLd,
} from "@/lib/seo";
import { JsonLd } from "./_components/json-ld";
import { ThemeProvider } from "./providers";
import { SiteHeader } from "./_components/site-header";
import { SiteFooter } from "./_components/site-footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();

  const defaults = generatePageSeo({
    title: dict.metadata.title,
    description: dict.metadata.description,
    locale,
  });

  return {
    ...defaults,
    // Pages set these themselves; inherited, they would give the 404 page the
    // homepage's canonical and an "index" directive.
    alternates: undefined,
    robots: undefined,
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: dict.common.brandName,
    },
    formatDetection: {
      telephone: false,
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfdfb" },
    { media: "(prefers-color-scheme: dark)", color: "#081713" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getCurrentLocale();
  const { dict } = await getCurrentDictionary();
  const organizationJsonLd = generateOrganizationJsonLd();
  const websiteJsonLd = generateWebsiteJsonLd(locale);
  const softwareJsonLd = generateSoftwareSuiteJsonLd();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${bricolage.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <JsonLd data={[organizationJsonLd, websiteJsonLd, softwareJsonLd]} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
          >
            {dict.common.skipToContent}
          </a>
          <SiteHeader
            brandName={dict.common.brandName}
            navLabels={dict.nav}
            ctaLabel={dict.common.getStarted}
            githubLabel={dict.common.openGitHub}
          />
          <div id="main-content" className="flex flex-1 flex-col">
            {children}
          </div>
          <SiteFooter
            brandName={dict.common.brandName}
            navLabels={dict.nav}
            footerLabels={dict.footer}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
