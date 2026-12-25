import type { Metadata } from "next";
import { Suspense } from "react";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import {
  BEST_PRACTICES,
  CONFIG_OPTIONS,
  SDK_PLATFORMS,
  SUPPORTED_AFFILIATE_PLATFORMS,
  VARIANT_FAMILIES,
} from "@/data/ecosystem";
import { PlatformCard } from "@/app/_components/platform-card";
import { ExternalLink } from "@/app/_components/external-link";
import { ExternalLinkIcon } from "@/app/_components/platform-icons";
import { DocsQuickStartClient } from "./docs-hub-client";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.docs.metaTitle,
    description: dict.docs.metaDescription,
    locale,
    pathname: "/docs",
  });
}

export default async function DocsPage() {
  const { dict } = await getCurrentDictionary();

  const jumpLinks = [
    { id: "sdk-docs", label: dict.docs.jumpSdk },
    { id: "quick-start", label: dict.docs.jumpQuickStart },
    { id: "config", label: dict.docs.jumpConfig },
    { id: "variants", label: dict.docs.jumpVariants },
    { id: "affiliate-platforms", label: dict.docs.jumpPlatforms },
    { id: "best-practices", label: dict.docs.jumpBestPractices },
  ];

  return (
    <main className="flex-1 bg-background">
      {/* Developer Hub Header */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            {dict.docs.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {dict.docs.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {dict.docs.subtitle}
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Sticky Jump-Link Sidebar (Google Developers style) */}
        <aside className="lg:col-span-3">
          <nav
            aria-label={dict.docs.jumpLinksTitle}
            className="rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-24"
          >
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              {dict.docs.jumpLinksTitle}
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {jumpLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="block rounded-lg px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-surface hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-border pt-4">
              <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                GitHub Pages Docs
              </p>
              <ul className="mt-2.5 space-y-2 text-sm">
                {SDK_PLATFORMS.map((platform) => (
                  <li key={platform.id}>
                    <ExternalLink
                      href={platform.docsUrl}
                      className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                    >
                      <span>{platform.shortName}</span>
                      <ExternalLinkIcon className="h-3 w-3" />
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="min-w-0 space-y-16 lg:col-span-9">
          {/* SDK Cards */}
          <section id="sdk-docs" className="scroll-mt-24">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {dict.docs.sdkSectionTitle}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {dict.docs.sdkSectionDesc}
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {SDK_PLATFORMS.map((platform) => (
                <PlatformCard
                  key={platform.id}
                  platform={platform}
                  labels={{
                    openRepo: dict.common.openRepo,
                    openDocs: dict.common.openDocs,
                  }}
                />
              ))}
            </div>
          </section>

          {/* Install & Quick Start */}
          <section id="quick-start" className="scroll-mt-24">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {dict.docs.quickStartTitle}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {dict.docs.quickStartDesc}
            </p>
            <div className="mt-6">
              <Suspense
                fallback={
                  <div className="h-64 animate-pulse rounded-2xl border border-border bg-surface" />
                }
              >
                <DocsQuickStartClient
                  platforms={SDK_PLATFORMS}
                  labels={{
                    copy: dict.common.copy,
                    copied: dict.common.copied,
                    copyFailed: dict.common.copyFailed,
                    openDocs: dict.common.openDocs,
                    openRepo: dict.common.openRepo,
                    installHeading: "1. Dependensi / Instalasi",
                    initHeading: "2. Inisialisasi & Tampilkan Interstitial",
                  }}
                />
              </Suspense>
            </div>
          </section>

          {/* Configuration Summary */}
          <section id="config" className="scroll-mt-24">
            <h2
              id="config-table-caption"
              className="text-2xl font-bold tracking-tight text-foreground"
            >
              {dict.docs.configTitle}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {dict.docs.configDesc}
            </p>
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="config-table-caption"
              className="scrollbar-subtle mt-6 overflow-x-auto rounded-2xl border border-border bg-card"
            >
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="border-b border-border bg-surface">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-foreground">
                      {dict.docs.colOption}
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground">
                      {dict.docs.colDefault}
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground">
                      {dict.docs.colBehavior}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {CONFIG_OPTIONS.map((row) => (
                    <tr key={row.option}>
                      <th className="px-4 py-3 font-mono text-xs font-semibold text-foreground">
                        {row.option}
                      </th>
                      <td className="px-4 py-3 font-mono text-xs text-primary">
                        {row.defaultValue}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {row.behavior}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 15 Card Variants */}
          <section id="variants" className="scroll-mt-24">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {dict.docs.variantsTitle}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {dict.docs.variantsDesc}
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {VARIANT_FAMILIES.map((family) => (
                <article
                  key={family.id}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <h3 className="text-base font-semibold text-foreground">
                    {family.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-primary">
                    {family.enumAndroid}
                  </p>
                  <p className="mt-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    Editorial (3)
                  </p>
                  <ul className="mt-2 space-y-1 font-mono text-[11px] text-foreground">
                    {family.editorial.map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    Playable (2)
                  </p>
                  <ul className="mt-2 space-y-1 font-mono text-[11px] text-emerald">
                    {family.playable.map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* 12 Affiliate Platforms */}
          <section id="affiliate-platforms" className="scroll-mt-24">
            <h2
              id="affiliate-table-caption"
              className="text-2xl font-bold tracking-tight text-foreground"
            >
              {dict.docs.affiliateTitle}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {dict.docs.affiliateDesc}
            </p>
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="affiliate-table-caption"
              className="scrollbar-subtle mt-6 overflow-x-auto rounded-2xl border border-border bg-card"
            >
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="border-b border-border bg-surface">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-foreground">
                      {dict.docs.colPlatform}
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground">
                      Enum (Android / iOS / Unity)
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground">
                      {dict.docs.colOgFetch}
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground">
                      {dict.docs.colNotes}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {SUPPORTED_AFFILIATE_PLATFORMS.map((item) => (
                    <tr key={item.id}>
                      <th className="px-4 py-3 font-semibold text-foreground">
                        {item.label}
                      </th>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                        {item.androidEnum} / {item.iosEnum} / {item.unityEnum}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            item.ogFetchAllowed
                              ? "bg-emerald-soft text-emerald-foreground"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {item.ogFetchAllowed ? "Ya" : "Tidak"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {item.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Best Practices */}
          <section id="best-practices" className="scroll-mt-24">
            <h2
              id="bp-table-caption"
              className="text-2xl font-bold tracking-tight text-foreground"
            >
              {dict.docs.bestPracticesTitle}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {dict.docs.bestPracticesDesc}
            </p>
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="bp-table-caption"
              className="scrollbar-subtle mt-6 overflow-x-auto rounded-2xl border border-border bg-card"
            >
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="border-b border-border bg-surface">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-foreground">
                      {dict.docs.colArea}
                    </th>
                    <th className="px-4 py-3 font-semibold text-emerald">
                      {dict.docs.colDo}
                    </th>
                    <th className="px-4 py-3 font-semibold text-destructive">
                      {dict.docs.colDont}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {BEST_PRACTICES.map((row) => (
                    <tr key={row.area}>
                      <th className="px-4 py-3 align-top font-semibold text-foreground">
                        {row.area}
                      </th>
                      <td className="px-4 py-3 align-top text-muted-foreground">
                        {row.doText}
                      </td>
                      <td className="px-4 py-3 align-top text-muted-foreground">
                        {row.dontText}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 rounded-2xl border border-amber/30 bg-amber-soft p-5 text-amber-foreground">
              <p className="text-sm font-semibold">
                {dict.docs.familiesNoticeTitle}
              </p>
              <p className="mt-1 text-sm leading-relaxed">
                {dict.docs.familiesNoticeBody}
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
